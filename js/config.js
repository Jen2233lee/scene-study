// ============================================================
// Researcher settings. This is the ONLY file you need to edit
// before launch (plus text.js for ethics wording).
// ============================================================

// 12-character experiment IDs from the DataPipe dashboard (pipe.jspsych.org).
// Leave "[FILL]" for now: mode=test will then run fully offline
// (random allocation, no upload, CSV downloaded at the end).
const DATAPIPE_IDS = {
  lab: "snhktdgz4Wru",
  online: "nTBSxeKIedNz",
  test: "YnP0DSNTuryE",
};

// Number of allocation slots per mode. Must match the DataPipe
// "number of conditions" setting (n = 252) and allocation.js.
const N_ALLOCATION_SLOTS = 252;

// What participants see at the very end, AFTER the data have been saved.
// Option A: show a completion code (set COMPLETION_REDIRECT_URL to "").
// Option B: redirect to the participant-pool URL (e.g. SONA credit URL).
const COMPLETION_CODE = "[FILL]";
const COMPLETION_REDIRECT_URL = ""; // e.g. "https://xxx.sona-systems.com/webstudy_credit.aspx?experiment_id=...&credit_token=...&survey_code="
// If the redirect URL needs the participant's pool ID, it is read from the URL
// parameter named here (e.g. ?mode=online&id=12345). It is used ONLY for the
// redirect and is NOT stored in the data file.
const POOL_ID_URL_PARAM = "id";

// Minimum display time (ms) of the condition instruction page (spec 4.2).
const MIN_INSTRUCTION_MS = 10000;

// Image display time (ms) and timing-check window (spec 5).
const IMAGE_MS = 7000;
const FIXATION_MS = 500;
const BLANK_MS = 1000;

// Number of main trials when running mode=test&debug=1.
const DEBUG_N_TRIALS = 4;
