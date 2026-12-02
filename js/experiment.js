// ============================================================
// FYP main study: savouring instructions x natural/built scenes
// jsPsych 8.4.0 + DataPipe extension 0.2.0
// Built from FYP_jsPsych_Main_Study_Spec.md (v1, 29 Nov 2026).
// Participant-facing text lives in text.js; settings in config.js.
// ============================================================

(function () {
  "use strict";

  // ---------- URL parameters (spec §1) ----------
  const params = new URLSearchParams(window.location.search);
  let MODE = params.get("mode");
  if (!["lab", "online", "test"].includes(MODE)) MODE = "online";
  const DEBUG = MODE === "test" && params.get("debug") === "1";
  const FORCE_COND = MODE === "test" ? params.get("cond") : null; // test only: savouring | feature | natural
  const FORCE_SLOT = MODE === "test" && params.get("slot") !== null ? parseInt(params.get("slot"), 10) : null;
  const POOL_ID = params.get(POOL_ID_URL_PARAM); // used only for the final redirect; never stored

  const isFilled = (id) => typeof id === "string" && id.length > 0 && !id.includes("FILL");
  const EXPERIMENT_ID = DATAPIPE_IDS[MODE];
  // mode=test without a DataPipe ID runs fully offline (no upload, CSV download at the end).
  const OFFLINE = MODE === "test" && !isFilled(EXPERIMENT_ID);

  if (!OFFLINE && !isFilled(EXPERIMENT_ID)) {
    // Real modes must never run without a DataPipe ID (no silent local fallback; spec §1).
    document.body.innerHTML = TEXT.start_error;
    throw new Error("DataPipe experiment ID for mode '" + MODE + "' is not set in config.js");
  }

  const LIST_NAME = MODE === "online" ? "online" : "lab"; // test uses the lab list (spec §1)
  const MIN_INSTR = DEBUG ? 1000 : MIN_INSTRUCTION_MS;

  // ---------- state ----------
  const state = {
    alloc: null, // {alloc_index, condition, questionnaire_order, rating_order}
    aborted: false,
    saveResult: null,
    compAttempts: 0,
    compPassed: false,
  };
  const subject_id = (function () {
    // jsPsych.randomization.randomID is available only after initJsPsych; use same alphabet.
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let s = "";
    const buf = new Uint32Array(10);
    crypto.getRandomValues(buf);
    for (let i = 0; i < 10; i++) s += chars[buf[i] % chars.length];
    return s;
  })();
  const FILENAME = `${MODE}_${subject_id}.csv`;
  const ratingOrder = () => ["pleasure"].concat(state.alloc.rating_order.split("-"));
  const cond = () => state.alloc.condition;

  // ---------- jsPsych init ----------
  const extensions = OFFLINE
    ? []
    : [
        {
          type: jsPsychExtensionPipe,
          params: {
            experiment_id: EXPERIMENT_ID,
            filename: () => FILENAME,
            format: "csv",
            wait_message: TEXT.save_wait,
            done_message: "", // completion screen is drawn in on_finish below
            on_save: (result) => {
              state.saveResult = result;
            },
          },
        },
      ];

  const jsPsych = initJsPsych({
    extensions: extensions,
    on_finish: onFinish,
  });

  const sessionStart = new Date();
  jsPsych.data.addProperties({
    subject_id: subject_id,
    mode: MODE,
    jspsych_version: jsPsych.version(),
    user_agent: navigator.userAgent,
    screen_w: screen.width,
    screen_h: screen.height,
    window_w: window.innerWidth,
    window_h: window.innerHeight,
    session_start_iso: sessionStart.toISOString(),
  });

  // ---------- helpers ----------
  const page = (html) => `<div class="text-page">${html}</div>`;

  function abortWith(msg) {
    state.aborted = true;
    jsPsych.abortExperiment(msg);
  }

  // Convert survey-likert / multi-choice response objects into flat named fields.
  function flattenLikert(data) {
    for (const [k, v] of Object.entries(data.response || {})) data[k] = v + 1; // 0-based -> 1-based raw value
    data.response = null;
  }

  function likertPages(task, items, labels, preamble, pageSizes, extra = {}) {
    const pages = [];
    let start = 0;
    pageSizes.forEach((n, p) => {
      const slice = items.slice(start, start + n);
      start += n;
      pages.push({
        type: jsPsychSurveyLikert,
        preamble: preamble + `<p class="page-count">Page ${p + 1} of ${pageSizes.length}</p>`,
        questions: slice.map(([name, prompt]) => ({ prompt, name, labels, required: true })),
        button_label: TEXT.continue_btn,
        scale_width: 760,
        data: { task: task, page: p + 1 },
        on_finish: flattenLikert,
        ...extra,
      });
    });
    return pages;
  }

  // ---------- 0. preload ----------
  const allImages = STIMULI_PRACTICE.map((s) => s.file).concat(STIMULI_MAIN.map((s) => s.file));
  const preload = {
    type: jsPsychPreload,
    images: allImages,
    show_progress_bar: true,
    message: TEXT.preload_message,
    error_message: TEXT.preload_error,
    continue_after_error: false,
    max_load_time: 120000,
    data: { task: "preload" },
  };

  // ---------- 1. browser check ----------
  const browserCheck = {
    type: jsPsychBrowserCheck,
    minimum_width: 1000,
    minimum_height: 600,
    window_resize_message:
      "<p>Your browser window is too small to complete this study. Please maximise the window or make it larger.</p>" +
      "<p>The minimum size is <span id='browser-check-min-width'></span> × <span id='browser-check-min-height'></span> pixels.</p>" +
      "<p>Current size: <span id='browser-check-actual-width'></span> × <span id='browser-check-actual-height'></span>.</p>",
    inclusion_function: (d) => d.mobile === false,
    exclusion_message: () => TEXT.browser_exclusion,
    data: { task: "browser_check" },
    on_finish: (d) => {
      if (d.mobile || d.width < 1000 || d.height < 600) state.aborted = true;
    },
  };

  // ---------- 2. consent ----------
  const consent = {
    type: jsPsychHtmlButtonResponse,
    stimulus: TEXT.info_sheet_html,
    choices: [TEXT.consent_agree, TEXT.consent_decline],
    data: { task: "consent" },
    on_finish: (d) => {
      d.consent = d.response === 0;
      if (!d.consent) abortWith(TEXT.consent_declined_msg);
    },
  };

  // ---------- 3. eligibility ----------
  const eligibility = {
    type: jsPsychSurveyMultiChoice,
    questions: TEXT.eligibility.map((q) => ({ prompt: q.prompt, name: q.name, options: ["Yes", "No"], required: true, horizontal: true })),
    button_label: TEXT.continue_btn,
    data: { task: "eligibility" },
    on_finish: (d) => {
      const r = d.response;
      Object.assign(d, r);
      d.response = null;
      d.eligible = r.elig_age === "Yes" && r.elig_vision === "Yes" && r.elig_device === "Yes" && r.elig_prior === "No";
      if (!d.eligible) abortWith(TEXT.ineligible_msg);
    },
  };

  // ---------- allocation (after eligibility, so ineligible people do not use slots) ----------
  const getAllocation = {
    type: jsPsychCallFunction,
    async: true,
    func: (done) => {
      (async () => {
        let n;
        try {
          if (OFFLINE) {
            n = FORCE_SLOT !== null ? FORCE_SLOT : Math.floor(Math.random() * N_ALLOCATION_SLOTS);
          } else {
            if (!isFilled(EXPERIMENT_ID)) throw new Error("DataPipe experiment ID for mode '" + MODE + "' is not set in config.js");
            n = await jsPsychExtensionPipe.getCondition(EXPERIMENT_ID);
            if (FORCE_SLOT !== null) n = FORCE_SLOT;
          }
          const entry = ALLOCATION[LIST_NAME][n];
          if (!entry) throw new Error("No allocation entry at index " + n);
          state.alloc = Object.assign({}, entry);
          if (FORCE_COND && ["savouring", "feature", "natural"].includes(FORCE_COND)) state.alloc.condition = FORCE_COND;
        } catch (err) {
          console.error(err);
          state.aborted = true;
          jsPsych.abortExperiment(TEXT.start_error, { allocation_error: String(err) });
          return;
        }
        jsPsych.data.addProperties({
          alloc_index: state.alloc.alloc_index,
          condition: state.alloc.condition,
          questionnaire_order: state.alloc.questionnaire_order,
          rating_order: state.alloc.rating_order,
          forced_condition: !!FORCE_COND,
        });
        done({});
      })();
    },
    data: { task: "allocation" },
  };

  // ---------- 4. fullscreen ----------
  const fullscreenOn = {
    type: jsPsychFullscreen,
    fullscreen_mode: true,
    message: TEXT.fullscreen_msg,
    button_label: TEXT.fullscreen_btn,
    data: { task: "fullscreen" },
  };

  // ---------- 5. PANAS-PA ----------
  const panas = {
    type: jsPsychSurveyLikert,
    preamble: TEXT.panas_preamble,
    questions: TEXT.panas_items.map((w) => ({ prompt: `<b>${w}</b>`, name: "panas_" + w.toLowerCase(), labels: TEXT.panas_labels, required: true })),
    randomize_question_order: true,
    button_label: TEXT.continue_btn,
    scale_width: 760,
    data: { task: "panas" },
    on_finish: (d) => {
      d.panas_order = d.question_order ? JSON.stringify(d.question_order) : null;
      flattenLikert(d);
    },
  };

  // ---------- 6. CNS and SBI (counterbalanced) ----------
  const cnsPages = () => likertPages("cns", TEXT.cns_items, TEXT.cns_labels, TEXT.cns_preamble, TEXT.cns_pages);
  const sbiPages = () => likertPages("sbi", TEXT.sbi_items, TEXT.sbi_labels, TEXT.sbi_preamble, TEXT.sbi_pages);
  const questionnaires = [
    {
      timeline: cnsPages().concat(sbiPages()),
      conditional_function: () => state.alloc.questionnaire_order === "CNS_first",
    },
    {
      timeline: sbiPages().concat(cnsPages()),
      conditional_function: () => state.alloc.questionnaire_order === "SBI_first",
    },
  ];

  // ---------- 7. general instructions ----------
  const generalInstructions = {
    type: jsPsychInstructions,
    pages: TEXT.general_instructions,
    show_clickable_nav: true,
    button_label_next: TEXT.next_btn,
    button_label_previous: TEXT.prev_btn,
    data: { task: "instructions", instruction_part: "general" },
  };

  // ---------- 8. condition instruction (min 10 s) ----------
  const conditionInstruction = (part) => ({
    type: jsPsychHtmlButtonResponse,
    stimulus: () => page(`<h2>${TEXT.condition_heading}</h2><p>${TEXT.condition_instruction[cond()]}</p>`),
    choices: [TEXT.continue_btn],
    enable_button_after: MIN_INSTR,
    data: { task: "instructions", instruction_part: part },
  });

  // ---------- 9. comprehension (max 3 attempts) ----------
  let compOptionOrder = [];
  const compQuestion = {
    type: jsPsychSurveyMultiChoice,
    questions: () => {
      compOptionOrder = jsPsych.randomization.shuffle(["A", "B", "C", "D"]);
      return [{ prompt: TEXT.comp_question, name: "comp", options: compOptionOrder.map((k) => TEXT.comp_options[k]), required: true }];
    },
    button_label: TEXT.continue_btn,
    data: { task: "comprehension" },
    on_finish: (d) => {
      const chosenText = d.response.comp;
      const letter = Object.keys(TEXT.comp_options).find((k) => TEXT.comp_options[k] === chosenText);
      state.compAttempts += 1;
      d.comp_choice = letter;
      d.comp_option_order = compOptionOrder.join("");
      d.comp_correct = letter === TEXT.comp_key[cond()];
      d.comp_attempt = state.compAttempts;
      d.response = null;
      if (d.comp_correct) state.compPassed = true;
    },
  };
  const compWrong = {
    timeline: [
      {
        type: jsPsychHtmlButtonResponse,
        stimulus: TEXT.comp_wrong,
        choices: [TEXT.continue_btn],
        data: { task: "comprehension_feedback" },
      },
      conditionInstruction("condition_repeat"),
    ],
    conditional_function: () => !state.compPassed && state.compAttempts < 3,
  };
  const compLoop = {
    timeline: [compQuestion, compWrong],
    loop_function: () => !state.compPassed && state.compAttempts < 3,
  };
  const compSummary = {
    type: jsPsychCallFunction,
    func: () => {
      jsPsych.data.addProperties({ comp_attempts: state.compAttempts, comp_passed: state.compPassed });
      return { comp_attempts: state.compAttempts, comp_passed: state.compPassed };
    },
    data: { task: "comprehension_summary" },
    on_finish: (d) => {
      delete d.value;
    },
  };

  // ---------- 5. trial structure ----------
  function makeTrialProcedure(phase, stimuli, startIndex) {
    const tvData = () => ({
      phase: phase,
      trial_number: jsPsych.evaluateTimelineVariable("trial_number"),
      image_id: jsPsych.evaluateTimelineVariable("image_id"),
      category: jsPsych.evaluateTimelineVariable("category"),
      orientation: jsPsych.evaluateTimelineVariable("orientation"),
    });
    let onset = 0;
    const fixation = {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<div class="fixation">+</div>',
      choices: "NO_KEYS",
      trial_duration: FIXATION_MS,
      data: () => Object.assign({ task: "fixation" }, tvData()),
    };
    const image = {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: () => `<img class="stim" src="${jsPsych.evaluateTimelineVariable("file")}" alt="">`,
      choices: DEBUG ? ["s"] : "NO_KEYS",
      trial_duration: IMAGE_MS,
      response_ends_trial: DEBUG,
      data: () => Object.assign({ task: "image" }, tvData()),
      on_load: () => {
        onset = performance.now();
      },
      on_finish: (d) => {
        const offset = performance.now();
        d.onset_ms = Math.round(onset * 10) / 10;
        d.offset_ms = Math.round(offset * 10) / 10;
        d.image_duration_ms = Math.round((offset - onset) * 10) / 10;
        d.response = null;
      },
    };
    const ratings = [0, 1, 2, 3].map((pos) => ({
      type: jsPsychHtmlButtonResponse,
      stimulus: () => `<p class="rating-q">${TEXT.rating_questions[ratingOrder()[pos]]}</p>`,
      choices: ["1", "2", "3", "4", "5", "6", "7"],
      button_layout: "flex",
      button_html: (choice, i) =>
        `<button class="jspsych-btn rate-btn">${choice}<span class="anchor">${
          i === 0 ? TEXT.rating_anchor_low : i === 6 ? TEXT.rating_anchor_high : "&nbsp;"
        }</span></button>`,
      data: () => Object.assign({ task: "rating", rating_type: ratingOrder()[pos], rating_position: pos + 1 }, tvData()),
      on_finish: (d) => {
        d.response = d.response + 1; // button index 0-6 -> 1-7
        d.stimulus = null;
      },
    }));
    const blank = {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: "",
      choices: "NO_KEYS",
      trial_duration: BLANK_MS,
      data: () => Object.assign({ task: "blank" }, tvData()),
    };
    return {
      timeline: [fixation, image].concat(ratings, [blank]),
      timeline_variables: stimuli.map((s, i) => Object.assign({}, s, { trial_number: startIndex + i + 1 })),
    };
  }

  const practiceProcedure = makeTrialProcedure("practice", STIMULI_PRACTICE, 0);

  // Main images: shuffled independently per participant; split into two halves.
  let mainOrder = jsPsych.randomization.shuffle(STIMULI_MAIN.slice());
  if (DEBUG) mainOrder = mainOrder.slice(0, DEBUG_N_TRIALS);
  const half = Math.ceil(mainOrder.length / 2);
  const main1 = makeTrialProcedure("main", mainOrder.slice(0, half), 0);
  const main2 = makeTrialProcedure("main", mainOrder.slice(half), half);

  const practiceIntro = {
    type: jsPsychHtmlButtonResponse,
    stimulus: TEXT.practice_intro,
    choices: [TEXT.continue_btn],
    data: { task: "instructions", instruction_part: "practice_intro" },
  };
  const startReminder = {
    type: jsPsychHtmlButtonResponse,
    stimulus: () => page(TEXT.practice_done + `<p class="reminder">${TEXT.reminder[cond()]}</p>`),
    choices: [TEXT.continue_btn],
    data: { task: "reminder", reminder_point: "start" },
  };
  const midReminder = {
    type: jsPsychHtmlButtonResponse,
    stimulus: () => page(TEXT.midpoint + `<p class="reminder">${TEXT.reminder[cond()]}</p>`),
    choices: [TEXT.continue_btn],
    data: { task: "reminder", reminder_point: "midpoint" },
  };

  // ---------- 15. exit fullscreen ----------
  const fullscreenOff = {
    type: jsPsychFullscreen,
    fullscreen_mode: false,
    delay_after: 0,
    data: { task: "fullscreen" },
    on_start: () => {
      state.plannedExitAt = jsPsych.getTotalTime();
    },
  };

  // ---------- 16. adherence ----------
  const adherence = {
    type: jsPsychSurveyLikert,
    preamble: TEXT.adherence_preamble,
    questions: TEXT.adherence_items.map(([name, prompt]) => ({ prompt, name, labels: TEXT.adherence_labels, required: true })),
    button_label: TEXT.continue_btn,
    scale_width: 760,
    data: { task: "adherence" },
    on_finish: flattenLikert,
  };
  const adherenceOpen = {
    type: jsPsychSurveyHtmlForm,
    html: `<p>${TEXT.adherence_open}</p><textarea name="adh_open" rows="4" cols="70"></textarea>`,
    button_label: TEXT.continue_btn,
    data: { task: "adherence" },
    on_finish: (d) => {
      d.adh_open = (d.response.adh_open || "").trim();
      d.response = null;
    },
  };

  // ---------- 17. recognition ----------
  const recognition = {
    type: jsPsychSurveyHtmlForm,
    html: () => {
      const imgs = jsPsych.randomization.shuffle(STIMULI_MAIN.slice());
      const cells = imgs
        .map(
          (s) =>
            `<label class="thumb"><img src="${s.file}" alt=""><span><input type="checkbox" name="rec_${s.image_id}"></span></label>`
        )
        .join("");
      return `<p class="form-prompt">${TEXT.recognition_prompt}</p><div class="thumb-grid">${cells}</div>`;
    },
    button_label: TEXT.continue_btn,
    data: { task: "recognition" },
    on_finish: (d) => {
      const ids = Object.keys(d.response || {})
        .filter((k) => k.startsWith("rec_"))
        .map((k) => k.slice(4));
      d.recognised_ids = ids.join(";");
      d.n_recognised = ids.length;
      d.response = null;
    },
  };

  // ---------- 18. nature contact ----------
  const natureContact = {
    type: jsPsychSurveyHtmlForm,
    html: () => {
      const opts = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}">${n}</option>`).join("");
      return `<div class="form-block">
        <p class="definition">${TEXT.nature_definition}</p>
        <p>${TEXT.nature_q1}</p>
        <p><select name="nature_days" required><option value="" selected disabled>Select</option>${opts}</select> days</p>
        <p>${TEXT.nature_q2}</p>
        <p><input type="number" name="nature_hours" min="0" max="168" step="1" required style="width:6em"> hours
           <input type="number" name="nature_mins" min="0" max="59" step="1" required style="width:6em"> minutes</p>
      </div>`;
    },
    button_label: TEXT.continue_btn,
    data: { task: "nature_contact" },
    on_finish: (d) => {
      const r = d.response;
      d.nature_days = parseInt(r.nature_days, 10);
      d.nature_hours = parseInt(r.nature_hours, 10);
      d.nature_mins = parseInt(r.nature_mins, 10);
      d.nature_minutes = d.nature_hours * 60 + d.nature_mins;
      d.response = null;
    },
  };

  // ---------- 19. demographics ----------
  const radios = (name, opts, otherIdx) =>
    opts
      .map(
        (o, i) =>
          `<label class="opt"><input type="radio" name="${name}" value="${o}" required> ${o}${
            i === otherIdx ? ` <input type="text" name="${name}_text" placeholder="${TEXT.demo.specify}">` : ""
          }</label>`
      )
      .join("");
  const demographics = {
    type: jsPsychSurveyHtmlForm,
    html: () => {
      const D = TEXT.demo;
      return `<div class="form-block">
        <p><b>${D.age}</b><br><input type="number" name="demo_age" min="18" max="99" required style="width:6em"></p>
        <p><b>${D.gender}</b><br>${radios("demo_gender", D.gender_opts, 3)}</p>
        <p><b>${D.year}</b><br>${radios("demo_year", D.year_opts, -1)}</p>
        <p><b>${D.major}</b><br><input type="text" name="demo_major" required style="width:24em"></p>
        <p><b>${D.childhood}</b><br>${radios("demo_childhood", D.childhood_opts, 2)}</p>
        <p><b>${D.lang}</b><br>${radios("demo_lang", D.lang_opts, 3)}</p>
      </div>`;
    },
    button_label: TEXT.continue_btn,
    data: { task: "demographics" },
    on_finish: (d) => {
      const r = d.response;
      d.demo_age = parseInt(r.demo_age, 10);
      d.demo_gender = r.demo_gender;
      d.demo_gender_text = r.demo_gender === "Prefer to self-describe" ? (r.demo_gender_text || "").trim() : "";
      d.demo_year = r.demo_year;
      d.demo_major = (r.demo_major || "").trim();
      d.demo_childhood = r.demo_childhood;
      d.demo_childhood_text = r.demo_childhood === "Other" ? (r.demo_childhood_text || "").trim() : "";
      d.demo_lang = r.demo_lang;
      d.demo_lang_text = r.demo_lang === "Other" ? (r.demo_lang_text || "").trim() : "";
      d.response = null;
    },
  };

  // ---------- 20. data quality ----------
  const quality = {
    type: jsPsychSurveyMultiChoice,
    questions: TEXT.quality.map((q) => ({ prompt: q.prompt, name: q.name, options: q.options, required: true })),
    button_label: TEXT.continue_btn,
    data: { task: "quality" },
    on_finish: (d) => {
      Object.assign(d, d.response);
      d.response = null;
    },
  };

  // ---------- 21. debrief ----------
  const debrief = {
    type: jsPsychHtmlButtonResponse,
    stimulus: TEXT.debrief_html,
    choices: [TEXT.debrief_btn],
    data: { task: "debrief" },
  };

  // ---------- interaction summary ----------
  const interactionSummary = {
    type: jsPsychCallFunction,
    func: () => {
      const inter = jsPsych.data.getInteractionData();
      const vals = inter.values();
      return {
        n_blur: vals.filter((e) => e.event === "blur").length,
        n_focus: vals.filter((e) => e.event === "focus").length,
        // exits before the planned exit at the end of the photograph task
        n_fullscreen_exit: vals.filter((e) => e.event === "fullscreenexit" && (state.plannedExitAt == null || e.time < state.plannedExitAt)).length,
        interaction_json: inter.json(),
        total_time_ms: jsPsych.getTotalTime(),
        completed: true,
      };
    },
    data: { task: "interaction_summary" },
    on_finish: (d) => {
      Object.assign(d, d.value);
      delete d.value;
    },
  };

  // ---------- 22. completion ----------
  function showCompletion() {
    const el = jsPsych.getDisplayElement();
    if (COMPLETION_REDIRECT_URL) {
      el.innerHTML = TEXT.redirect_html;
      const url = COMPLETION_REDIRECT_URL + (POOL_ID ? encodeURIComponent(POOL_ID) : "");
      setTimeout(() => (window.location.href = url), 1500);
    } else {
      el.innerHTML = TEXT.completion_html(COMPLETION_CODE);
    }
  }

  function onFinish() {
    if (OFFLINE) {
      jsPsych.data.get().localSave("csv", FILENAME);
      if (!state.aborted) {
        showCompletion();
        jsPsych.getDisplayElement().insertAdjacentHTML("beforeend", "<p class='test-note'>[test mode, offline: data downloaded as " + FILENAME + "]</p>");
      }
      return;
    }
    if (state.aborted) return; // abort message is written by jsPsych after this
    if (state.saveResult && state.saveResult.ok) {
      showCompletion();
    } else {
      jsPsych.getDisplayElement().innerHTML = TEXT.save_failed;
      if (MODE === "lab") jsPsych.data.get().localSave("csv", FILENAME);
    }
  }

  // ---------- assemble ----------
  const timeline = [
    preload,
    browserCheck,
    consent,
    eligibility,
    getAllocation,
    fullscreenOn,
    panas,
    ...questionnaires,
    generalInstructions,
    conditionInstruction("condition"),
    compLoop,
    compSummary,
    practiceIntro,
    practiceProcedure,
    startReminder,
    main1,
    midReminder,
    main2,
    fullscreenOff,
    adherence,
    adherenceOpen,
    recognition,
    natureContact,
    demographics,
    quality,
    debrief,
    interactionSummary,
  ];

  // Expose for automated QA only.
  window.__FYP = { jsPsych, state, MODE, OFFLINE, DEBUG, FILENAME };

  jsPsych.run(timeline);
})();
