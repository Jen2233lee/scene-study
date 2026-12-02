// ============================================================
// All participant-facing text (spec v1, 29 Nov 2026).
// Edit wording here only. Do not change item order or the
// number of scale points without updating the analysis plan.
// Items marked [FILL] must be replaced with ethics-approved text.
// ============================================================

const TEXT = {
  // ---------- generic ----------
  start_error: "<p>We could not start the study. Please refresh the page or contact the researcher.</p>",
  preload_error: "<p>Some images could not be loaded, so the study cannot run correctly. Please refresh the page or contact the researcher.</p>",
  preload_message: "<p>Loading the study. Please wait…</p>",
  browser_exclusion:
    "<p>This study must be completed on a desktop or laptop computer, with a browser window of at least 1000 × 600 pixels.</p>" +
    "<p>If you are on a computer, please make the window larger (or maximise it). Otherwise, please return on a computer.</p>",
  continue_btn: "Continue",
  next_btn: "Next",
  prev_btn: "Previous",
  save_failed: "<p>Your data could not be saved. Please contact the researcher.</p>",
  save_wait: "<p>Saving data. Please do not close this page.</p>",

  // ---------- consent (spec §2 step 2) ----------
  info_sheet_html:
    "<div class='text-page'><h2>Information Sheet</h2>" +
    "<p style='color:#b00'>[FILL] Paste the ethics-approved information sheet here, word for word.</p>" +
    "<h3>Consent</h3>" +
    "<p style='color:#b00'>[FILL] Paste the ethics-approved consent statements here.</p>" +
    "<p>Do you agree to take part in this study?</p></div>",
  consent_agree: "I agree to take part",
  consent_decline: "I do not agree",
  consent_declined_msg: "<p>Thank you for your interest. You have chosen not to take part. You may now close this page.</p>",

  // ---------- eligibility (spec §3.1) ----------
  eligibility: [
    { name: "elig_age", prompt: "Are you 18 years of age or older?" },
    { name: "elig_vision", prompt: "Do you have normal or corrected-to-normal vision (e.g., with glasses or contact lenses)?" },
    { name: "elig_device", prompt: "Are you completing this study on a desktop or laptop computer (not a phone or tablet)?" },
    {
      name: "elig_prior",
      prompt:
        "Have you previously taken part in a study in which you rated photographs of outdoor scenes (for example, an earlier rating survey for this project)?",
    },
  ],
  ineligible_msg: "<p>Thank you for your interest. Based on your answers, you are not eligible for this study. You may now close this page.</p>",

  fullscreen_msg: "<p>The study will switch to full-screen mode.</p>",
  fullscreen_btn: "Continue",

  // ---------- PANAS-PA (spec §3.2) ----------
  panas_preamble:
    "<p>This scale consists of a number of words that describe different feelings and emotions. Indicate to what extent you feel this way <b>right now, that is, at the present moment</b>.</p>",
  panas_labels: ["1<br>Very slightly or not at all", "2<br>A little", "3<br>Moderately", "4<br>Quite a bit", "5<br>Extremely"],
  panas_items: ["Interested", "Excited", "Strong", "Enthusiastic", "Proud", "Alert", "Inspired", "Determined", "Attentive", "Active"],

  // ---------- CNS (spec §3.3) ----------
  cns_preamble:
    "<p>Please answer each of these questions in terms of the way you generally feel. There are no right or wrong answers. Simply state as honestly and candidly as you can what you are presently experiencing.</p>",
  cns_labels: ["1<br>Strongly disagree", "2<br>Disagree", "3<br>Neutral", "4<br>Agree", "5<br>Strongly agree"],
  // name, text. AC1 correct answer = 2 ("Disagree").
  cns_items: [
    ["cns_01", "I often feel a sense of oneness with the natural world around me."],
    ["cns_02", "I think of the natural world as a community to which I belong."],
    ["cns_03", "I recognize and appreciate the intelligence of other living organisms."],
    ["cns_04", "I often feel disconnected from nature."],
    ["cns_05", "When I think of my life, I imagine myself to be part of a larger cyclical process of living."],
    ["cns_06", "I often feel a kinship with animals and plants."],
    ["cns_07", "I feel as though I belong to the Earth as equally as it belongs to me."],
    ["cns_ac1", "To show that you are reading carefully, please select \"Disagree\" for this statement."],
    ["cns_08", "I have a deep understanding of how my actions affect the natural world."],
    ["cns_09", "I often feel part of the web of life."],
    ["cns_10", "I feel that all inhabitants of Earth, human, and nonhuman, share a common 'life force'."],
    ["cns_11", "Like a tree can be part of a forest, I feel embedded within the broader natural world."],
    ["cns_12", "When I think of my place on Earth, I consider myself to be a top member of a hierarchy that exists in nature."],
    ["cns_13", "I often feel like I am only a small part of the natural world around me, and that I am no more important than the grass on the ground or the birds in the trees."],
    ["cns_14", "My personal welfare is independent of the welfare of the natural world."],
  ],
  cns_pages: [8, 7], // items per page (15 rows incl. AC1)

  // ---------- SBI (spec §3.4) ----------
  sbi_preamble:
    "<p>Please indicate how much you generally agree or disagree with each of the following statements. Please respond according to how you truly feel, rather than how you think you should feel.</p>",
  sbi_labels: [
    "1<br>Strongly disagree",
    "2<br>Disagree",
    "3<br>Slightly disagree",
    "4<br>Neither agree nor disagree",
    "5<br>Slightly agree",
    "6<br>Agree",
    "7<br>Strongly agree",
  ],
  // AC2 correct answer = 5 ("Slightly agree").
  sbi_items: [
    ["sbi_01", "Before a good thing happens, I look forward to it in ways that give me pleasure in the present."],
    ["sbi_02", "It's hard for me to hang onto a good feeling for very long."],
    ["sbi_03", "I enjoy looking back on happy times from my past."],
    ["sbi_04", "I don't like to look forward to good times too much before they happen."],
    ["sbi_05", "I know how to make the most of a good time."],
    ["sbi_06", "I don't like to look back at good times too much after they've taken place."],
    ["sbi_07", "I feel a joy of anticipation when I think about upcoming good things."],
    ["sbi_08", "When it comes to enjoying myself, I'm my own \"worst enemy.\""],
    ["sbi_09", "I can make myself feel good by remembering pleasant events from my past."],
    ["sbi_10", "For me, anticipating what upcoming good events will be like is basically a waste of time."],
    ["sbi_11", "When something good happens, I can make my enjoyment of it last longer by thinking or doing certain things."],
    ["sbi_12", "When I reminisce about pleasant memories, I often start to feel sad or disappointed."],
    ["sbi_13", "I can enjoy pleasant events in my mind before they actually occur."],
    ["sbi_14", "I can't seem to capture the joy of happy moments."],
    ["sbi_15", "I like to store memories of fun times that I go through so that I can recall them later."],
    ["sbi_16", "It's hard for me to get very excited about fun times before they actually take place."],
    ["sbi_ac2", "For this statement, please select 'Slightly agree'."],
    ["sbi_17", "I feel fully able to appreciate good things that happen to me."],
    ["sbi_18", "I find that thinking about good times from the past is basically a waste of time."],
    ["sbi_19", "I can make myself feel good by imagining what a happy time that is about to happen will be like."],
    ["sbi_20", "I don't enjoy things as much as I should."],
    ["sbi_21", "It's easy for me to rekindle the joy from pleasant memories."],
    ["sbi_22", "When I think about a pleasant event before it happens, I often start to feel uneasy or uncomfortable."],
    ["sbi_23", "It's easy for me to enjoy myself when I want to."],
    ["sbi_24", "For me, once a fun time is over and gone, it's best not to think about it."],
  ],
  sbi_pages: [7, 6, 6, 6], // 25 rows incl. AC2

  // ---------- general instructions (spec §4.1) ----------
  general_instructions: [
    "<div class='text-page'><p>In the next part of the study, you will see a series of photographs of outdoor places. Each photograph will appear for 7 seconds, after a small cross (+) in the centre of the screen. You do not need to press anything while the photograph is shown. Please keep your eyes on the screen for the whole time.</p></div>",
    "<div class='text-page'><p>After each photograph, you will answer four short questions about your experience of it, each on a scale from 1 (not at all) to 7 (very much). One question asks about awe. By awe, we mean a feeling of wonder or of being deeply impressed. There are no right or wrong answers, and you are not expected to feel any particular way about any photograph.</p></div>",
  ],

  // ---------- condition instruction (spec §4.2) ----------
  condition_heading: "How to view the photographs",
  condition_instruction: {
    savouring:
      "While viewing each scene, deliberately attend to aspects that you find enjoyable or pleasing. Allow yourself to appreciate these aspects and the positive feelings they evoke, and try to stay with those feelings during the viewing period. There is no requirement to feel positive if the scene does not produce that response. After each image, you will rate your experience of it.",
    feature:
      "While viewing each scene, attend to its observable visual characteristics, such as colours, shapes, spatial arrangement, and the distribution of objects. Describe these features silently to yourself in a factual way. The task is to observe the visual information rather than deliberately intensify your emotional response. After each image, you will rate your experience of it.",
    natural:
      "View each scene as you normally would. There is no particular strategy to use and no requirement to change how you feel. After each image, you will rate your experience of it.",
  },

  // ---------- comprehension (spec §4.3) ----------
  comp_question: "While each photograph is on the screen, what have you been asked to do?",
  comp_options: {
    A: "Deliberately attend to what I find enjoyable or pleasing and try to stay with any positive feelings.",
    B: "Attend to the visual features (colours, shapes, layout) and describe them silently in a factual way.",
    C: "View each scene as I normally would, without any particular strategy.",
    D: "Memorise as many details as possible for a memory test later.",
  },
  comp_key: { savouring: "A", feature: "B", natural: "C" },
  comp_wrong: "<p>That is not quite right. Please read your viewing instructions again.</p>",

  // ---------- practice / reminders (spec §2, §4.4) ----------
  practice_intro: "<p>You will now do 2 practice trials.</p>",
  practice_done: "<p>Practice complete. The main task will now begin.</p>",
  reminder: {
    savouring: "Reminder: while each scene is shown, deliberately attend to aspects you find enjoyable or pleasing, and try to stay with any positive feelings they evoke.",
    feature: "Reminder: while each scene is shown, attend to its visual characteristics, such as colours, shapes and spatial arrangement, and describe them silently in a factual way.",
    natural: "Reminder: view each scene as you normally would.",
  },
  midpoint: "<p>You are halfway through. Take a short break if you need one.</p>",

  // ---------- rating screens (spec §5) ----------
  rating_questions: {
    pleasure: "How much pleasure did you experience while viewing this scene?",
    beauty: "How beautiful did you find this scene?",
    awe: "How much awe did you experience while viewing this scene?",
    calm: "How calm did you feel while viewing this scene?",
  },
  rating_anchor_low: "Not at all",
  rating_anchor_high: "Very much",

  // ---------- post-task (spec §6) ----------
  adherence_preamble: "<p>Please think about the photograph task you have just completed.</p>",
  adherence_labels: ["1<br>Strongly disagree", "2", "3", "4", "5", "6", "7<br>Strongly agree"],
  adherence_items: [
    ["adh_1", "During the viewing task, I deliberately appreciated aspects of the scenes that felt pleasant."],
    ["adh_2", "I tried to maintain or deepen any positive feelings that arose."],
    ["adh_3", "I silently described the scenes' visual features in a factual way."],
    ["adh_4", "I followed the viewing instruction assigned to me."],
  ],
  adherence_open: "In a sentence or two, what did you usually do while each photograph was on the screen? (optional)",

  recognition_prompt:
    "Did you recognise any of these specific places (i.e., you know where the photograph was taken)? Tick all that you recognise. If none, leave all unticked.",

  nature_definition:
    "By natural outdoor settings we mean places such as country parks, hiking trails, beaches, woodland, mountains or large parks with mostly natural features. Do not count passing street trees or brief walks between buildings.",
  nature_q1: "In the past 7 days, on how many days did you intentionally visit a natural outdoor setting?",
  nature_q2: "In the past 7 days, approximately how much time in total did you spend in natural outdoor settings?",

  demo: {
    age: "Age (in years)",
    gender: "Gender",
    gender_opts: ["Female", "Male", "Non-binary", "Prefer to self-describe", "Prefer not to say"],
    year: "Year of study",
    year_opts: ["Year 1", "Year 2", "Year 3", "Year 4 or above", "Postgraduate", "Not a student"],
    major: "Major / field of study",
    childhood: "Where did you spend most of your childhood (up to age 12)?",
    childhood_opts: ["Hong Kong", "Mainland China", "Other"],
    lang: "First language",
    lang_opts: ["Cantonese", "Mandarin", "English", "Other"],
    specify: "please specify",
  },

  quality: [
    {
      name: "q_interrupted",
      prompt: "Were you interrupted or did you do anything else (e.g., phone, messages, other tabs) during the photograph task?",
      options: ["No", "Yes, briefly", "Yes, several times"],
    },
    {
      name: "q_use_data",
      prompt: "In your honest opinion, should we use your data in our analyses? (Your answer will not affect your credit.)",
      options: ["Yes", "No"],
    },
  ],

  // ---------- debrief (spec §7) ----------
  debrief_html:
    "<div class='text-page'><h2>Debrief</h2>" +
    "<p style='color:#b00'>[FILL] Paste the ethics-approved debrief text here. It must: explain the random assignment to one of three viewing instructions (savouring, feature-focused viewing, natural viewing); explain that the study examines how viewing instructions, connectedness to nature and savouring beliefs relate to responses to natural and built scenes; state that the task is not a psychological treatment; give researcher, supervisor and ethics contacts; ask participants not to discuss the instructions with potential participants.</p></div>",
  debrief_btn: "Submit my responses",

  // ---------- completion (spec §2 step 22) ----------
  completion_html: (code) =>
    `<div class='text-page'><h2>Thank you</h2><p>Your responses have been saved.</p><p>Your completion code is: <b style="font-size:1.4em">${code}</b></p><p>You may now close this page.</p></div>`,
  redirect_html: "<p>Your responses have been saved. Returning you to the participant pool. Please do not close this page.</p>",
};
