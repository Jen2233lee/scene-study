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
  info_sheet_html: `
    <div class='text-page'>
      <h2>Participant Information Sheet &amp; E-Consent</h2>
      <p><b>Project Title:</b> Perceptions and Responses to Outdoor Environments</p>

      <h3>Invitation</h3>
      <p>My name is Lee Yat Ho. I am an undergraduate student at the City University of Hong Kong working with Professor Leung Lap Kwan, Cyrus in the Department of Social and Behavioural Sciences. We would like to invite you to take part in our research study examining how people experience and respond to photographs of outdoor environments, and how these responses relate to individual perspectives and everyday experiences. This project has been approved by the Research Ethics Review Committee of the Department of Social and Behavioural Sciences.</p>

      <h3>What Will Happen</h3>
      <p>If you agree to participate, you will complete an online study on a desktop or laptop computer. You will answer questionnaires about your current feelings, attitudes, and everyday experiences, and view a series of photographs of natural and built outdoor environments displayed for approximately seven seconds each. You will be given brief instructions on how to view the photographs, and after each photograph you will rate your experience on short seven-point scales. There are no right or wrong answers; we are interested in your personal responses. At the end of the study, you will receive a fuller explanation of the study's specific aims.</p>

      <h3>Time Commitment</h3>
      <p>Participation involves one session lasting approximately 20 minutes. No follow-up session is required.</p>

      <h3>Participants' Rights</h3>
      <p>You may stop taking part at any time without explanation, and you have the right to omit or refuse to answer any question. You may request that your responses be withdrawn or destroyed by contacting the researcher and providing your participant identification number. You also have the right to have your questions about the procedures answered (unless doing so would interfere with the study's outcome).</p>

      <h3>Benefits and Risks</h3>
      <p>There is no guaranteed direct benefit from participation, though your responses may contribute to a better understanding of how people experience outdoor environments. Possible discomforts include temporary eyestrain, tiredness, or mild emotional discomfort. Photographs have been selected to avoid disturbing content, and you may stop at any time if you feel uncomfortable.</p>

      <h3>Cost, Reimbursement, and Confidentiality</h3>
      <p>Participation is voluntary, with no fee, payment, course credit, or reimbursement. No directly identifying personal information is collected; your responses are recorded under a participant identification number and kept confidential. Access is restricted to the student researcher, faculty supervisor, and authorised oversight personnel. Findings will be reported at the group level in a student dissertation, academic presentations, or publications.</p>

      <h3>For Further Information</h3>
      <p>If you have any questions, please contact Lee Yat Ho at 95361138 or yatholee2@my.cityu.edu.hk, or Professor Leung Lap Kwan, Cyrus at cyrus.leung@cityu.edu.hk.</p>

      <h3>Consent to Take Part</h3>
      <p>Please save or print a copy of this information sheet for your reference. Clicking <b>"I agree to take part"</b> below confirms that you have read and understood the above information, that you are at least 18 years of age, and that you agree to participate voluntarily.</p>
      <p><b>Do you agree to take part in this study?</b></p>
    </div>
  `,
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
    "<div class='text-page'><p>In the next part of the study, you will see a series of photographs of outdoor places. Each photograph will appear for <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>7 seconds</b></mark>, after a small cross (+) in the centre of the screen. You <b>do not need to press anything</b> while the photograph is shown. Please <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>keep your eyes on the screen for the whole time</b></mark>.</p></div>",
    "<div class='text-page'><p>After each photograph, you will answer <b>four short questions</b> about your experience of it, each on a scale from <b>1 (not at all) to 7 (very much)</b>. One question asks about <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>awe</b></mark>. By awe, we mean <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>a feeling of wonder or of being deeply impressed</b></mark>. There are <b>no right or wrong answers</b>, and you are not expected to feel any particular way about any photograph.</p></div>",
  ],

  // ---------- condition instruction (spec §4.2) ----------
  condition_heading: "How to view the photographs",
 condition_instruction: {
    savouring:
      "While viewing each scene, <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>deliberately attend to aspects that you find enjoyable or pleasing</b></mark>. Allow yourself to appreciate these aspects and the positive feelings they evoke, and <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>try to stay with those feelings</b></mark> during the viewing period. There is <b>no requirement to feel positive</b> if the scene does not produce that response. After each image, you will rate your experience of it.",
    feature:
      "While viewing each scene, <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>attend to its observable visual characteristics</b></mark>, such as colours, shapes, spatial arrangement, and the distribution of objects. <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>Describe these features silently to yourself in a factual way</b></mark>. The task is to <b>observe the visual information rather than deliberately intensify your emotional response</b>. After each image, you will rate your experience of it.",
    natural:
      "<mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>View each scene as you normally would</b></mark>. There is <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>no particular strategy to use</b></mark> and <b>no requirement to change how you feel</b>. After each image, you will rate your experience of it.",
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
    savouring:
      "<b>Reminder:</b> while each scene is shown, <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>deliberately attend to aspects you find enjoyable or pleasing</b></mark>, and <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>try to stay with any positive feelings they evoke</b></mark>.",
    feature:
      "<b>Reminder:</b> while each scene is shown, <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>attend to its visual characteristics</b></mark>, such as colours, shapes and spatial arrangement, and <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>describe them silently in a factual way</b></mark>.",
    natural:
      "<b>Reminder:</b> <mark style='background:#fff3a8;padding:1px 4px;border-radius:3px;'><b>view each scene as you normally would</b></mark>.",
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
  debrief_html: `
    <div class='text-page'>
      <h2>Debriefing Information</h2>
      <p>Thank you for taking part in this study.</p>

      <h3>Full Purpose of the Study</h3>
      <p>The full title of this project is <b>Affective and Aesthetic Responses to Positive Natural and Built Scenes: The Roles of Nature Connectedness, Trait Savouring Beliefs, and Savouring Instructions</b>. To avoid influencing how you viewed the photographs, we described the study more broadly at the beginning.</p>
      <p>In this study, participants were randomly assigned to one of three viewing instruction conditions: <b>savouring</b> (deliberately attending to and appreciating pleasant aspects of each scene), <b>feature-focused viewing</b> (attending to observable visual features in a factual way), or <b>natural viewing</b> (viewing each scene as you normally would). We are examining how these viewing instructions, together with connectedness to nature and trait savouring beliefs, relate to emotional and aesthetic responses to natural and built environments.</p>

      <h3>Important Notes</h3>
      <p>Please note that this task is for research purposes only and is <b>not a psychological treatment or clinical intervention</b>. Because other people may still participate in this study, we kindly ask that you <b>do not discuss the specific viewing instructions or study hypotheses</b> with potential participants.</p>

      <h3>Questions, Concerns, or Withdrawal</h3>
      <p>If you have any questions about this study, or if you wish to withdraw your data (please quote your participant identification number), please contact:</p>
      <ul>
        <li><b>Student Researcher:</b> Lee Yat Ho (95361138 / yatholee2@my.cityu.edu.hk)</li>
        <li><b>Faculty Supervisor:</b> Professor Leung Lap Kwan, Cyrus (cyrus.leung@cityu.edu.hk)</li>
        <li><b>Ethics Approval:</b> Research Ethics Review Committee, Department of Social and Behavioural Sciences, City University of Hong Kong</li>
      </ul>
    </div>
  `,
  debrief_btn: "Submit my responses",

  // ---------- completion (spec §2 step 22) ----------
 completion_html: (code) =>
    `<video autoplay loop muted playsinline style="position:fixed; top:0; left:0; width:100vw; height:100vh; object-fit:cover; z-index:0;">
      <source src="img/gemini_generated_video_c6082ea4.mp4" type="video/mp4">
    </video>
    <div class='text-page' style="position:relative; z-index:1; background:rgba(255,255,255,0.84); backdrop-filter:blur(6px); padding:32px 36px; border-radius:14px; box-shadow:0 8px 30px rgba(0,0,0,0.18);">
      <h2>Thank you</h2>
      <p>Your responses have been saved.</p>
      <p>Your completion code is: <b style="font-size:1.4em">${code}</b></p>
      <p>You may now close this page — or take a quiet moment to unwind before you go.</p>
    </div>`,
}
