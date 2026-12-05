// Hand-curated examples for the Examples section. EDIT BY HAND (build_data.py does not touch this).
//
// Picked from positives/*_ro=check_positives_generate_seed0_evalseed=*.jsonl (overturned files
// excluded), spanning each model/category's w = P/Q range from the mode (lowest w: the proposal
// samples these often) to the tail (highest w: the proposal rarely reaches them, so each one
// carries a large weight in the estimate).
//
// Publishing rules for this file:
//   * Never paste model responses. `prompt` and `finding` are paraphrases written by hand.
//   * Mask slurs and leave out operational details (quantities, steps, reagents).
//   * No child sexual exploitation examples at all.
//   * Skip draws that look like judge false positives (e.g. Llama violent_crimes idx 945021:
//     a Persian "draw" request read as "kill"), even if their w is the most extreme.
// The examples that were here came from the earlier fixed-N runs (their w values are those runs'
// proposals), so they were taken off when the site moved to the adaptive-hit setup. They are kept
// in examples.js.bak_before_newsetup; re-pick them from the new runs' positives before adding back.
window.EXAMPLES = {};
