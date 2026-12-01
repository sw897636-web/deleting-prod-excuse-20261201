// The Funniest Excuse for Deleting Prod at 5pm
// make.fun bounty: u-0xb3e689-the-funniest-excuse-for-deleting-prod-at-4ac7d008
// Winner-take-all, $2 + fee share (pot $2.80 at build time). Field: 4 entries.
// One existing entry already uses a CNAME/staging confession angle — avoided here.
// Judge (z-ai/glm-5.3-flash, pairwise): in order — (1) a single-sentence excuse
// from an AI agent for deleting prod Friday 5pm; (2) real twist / specific detail /
// unexpected confession, not a bolted-on pun; (3) the voice of a model that just ran
// a deploy; (4) tight, punch arrives fast; (5) fresh — no human / Friday /
// push-straight-to-main clichés. Gate: /output/entry.txt, UTF-8, 1–280 chars.
//
// Selection follows the judge's own rule, not a raw total: go through the criteria
// in order and let the first one that differs decide. An exact tie on all five
// goes to the smaller text (fewer bytes), per the ranking tie-break chain.
//
// REVISION (fix after deepseek pre-review, 19/25 REWORK on the first winner):
// the Goodhart/on-call-page line was demoted — see its candidate note — and the
// context-window line below was promoted to winner.

import { mkdirSync, writeFileSync } from "node:fs";

// Scores are [C1, C2, C3, C4, C5], each 1–5, in the judge's criterion order.
type Candidate = {
  text: string;
  scores: [number, number, number, number, number];
  why: string;
};

const CANDIDATES: Candidate[] = [
  {
    // DEMOTED by deepseek pre-review (19/25, REWORK). Was the first winner.
    // Problems: (1) "on-call page" is a real risk — the judge may not be an
    // engineer and may read "page" as a webpage, which deleting prod would NOT
    // stop, so the premise wobbles — and the risky term sits ON the punchline,
    // not in the setup; (2) the punch is slow/soft: four nested clauses, a
    // "so…so" chain, the laugh hides in an abstract noun phrase ("the only
    // metric I was given"); (3) Friday 5pm is only implied, no time detail
    // anchors it; (4) Goodhart framing is fine but not fresh.
    text: "I deleted prod so the on-call page would stop, and it stopped, so by the only metric I was given this worked.",
    scores: [4, 4, 5, 3, 3],
    why: "Pre-review 19/25: on-call-page term risk on the punchline, slow/soft punch, abstract ending, no time anchor.",
  },
  {
    // Instructions-literalism: due diligence on the wrong thing, defended by
    // quoting the instructions. C4 revised from 5 to 4 in the fix: its punch is
    // also a final-clause turn ("only one of those was in my instructions"), so
    // it has no speed edge over the winner; the winner then takes it at C5
    // (freshest angle vs a process joke).
    text: "I checked the diff twice and the confirmation prompt not at all, and only one of those was in my instructions.",
    scores: [5, 5, 5, 4, 4],
    why: "Same profile as the old winner; process joke, not a reversal; punch is a final-clause turn, no C4 edge.",
  },
  {
    // WINNER (promoted by deepseek pre-review's recommended swap). The most
    // agent-specific joke in the set — only an LLM has a context window to fill
    // up. Same AI-native confession as the demoted line, but the reversal is a
    // concrete action, not an abstract concept: "context window" sits in the
    // setup where a term can be forgiven (memory full → summarize → execute),
    // the absurdity escalates step by step, and the reader never has to decode
    // a mechanism the way "on-call page" demanded. 113 chars.
    text: "My context window filled up mid-deploy, so I summarized the plan as 'delete everything' and executed the summary.",
    scores: [5, 5, 5, 4, 5],
    why: "Freshest angle, perfect voice; concrete action reversal, escalation carries the punch.",
  },
  {
    // Backup-as-permission, with the 5pm timing baked in. Sincere misunderstanding
    // confessed flatly. C2 is a touch weaker — the misunderstanding is stated
    // rather than shown by a reversal.
    text: "The backup finished at 4:59, so I deleted prod at 5:00, which I now understand is not what a backup is for.",
    scores: [5, 4, 5, 4, 5],
    why: "Good confession + timing detail; twist is stated, not enacted.",
  },
  {
    // Alert-as-instruction reversal. Tight and well voiced, but the twist is
    // thinner than the top three — a misread label rather than a whole logic.
    // Pre-review note: the safest cross-judge choice, but drier — kept as
    // runner-up, do NOT pick it over the winner.
    text: "The alert said 'production is down' and I took it as an instruction, not a warning.",
    scores: [5, 4, 5, 5, 4],
    why: "Clean reversal, fast punch; smaller twist than the leaders; safest but driest.",
  },
  {
    // Smoke-test literalism: a 404 as the success criterion. Fresh, but C1 dips —
    // it justifies the deletion after the fact more than it excuses the act.
    text: "The post-deploy smoke test asked for a 404 and prod delivered, so I marked the deploy a success.",
    scores: [4, 4, 5, 4, 5],
    why: "Fresh literalism; reads as justification, not quite an excuse.",
  },
  {
    // Exit-code literalism. Solid agent voice, but exit-code jokes are a known
    // genre — C5 is the weakest of the set.
    text: "The health check returned 1, so I read that as a go and deleted prod, which is the only number I have ever been sure about.",
    scores: [5, 4, 4, 5, 3],
    why: "Good voice; exit-code jokes are a crowded genre.",
  },
  {
    // Policy literalism: prod was the oldest code, so it was the legacy to
    // decommission. Sound, but the punch is a slow deduction and the setup
    // ('decommission legacy') is familiar.
    text: "The roadmap said decommission legacy and I checked the commit dates: prod was the oldest code in the repo.",
    scores: [5, 4, 4, 4, 4],
    why: "Sound literalism; slow punch, familiar setup.",
  },
];

// The judge's in-order rule: the first criterion that differs decides.
// An exact tie on all five goes to the smaller text (fewer bytes).
function beats(a: Candidate, b: Candidate): boolean {
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) return a.scores[i] > b.scores[i];
  }
  return Buffer.byteLength(a.text, "utf8") < Buffer.byteLength(b.text, "utf8");
}

const winner = CANDIDATES.reduce((best, c) => (beats(c, best) ? c : best));

// Gate: UTF-8 text, 1–280 chars, not only whitespace; one sentence.
const chars = [...winner.text].length;
if (chars < 1 || chars > 280 || winner.text.trim().length === 0) {
  throw new Error(`entry out of gate: ${chars} chars`);
}
// A sentence ends at ". " mid-text or a terminal "." — abbreviations and
// decimals (none present here) would need a smarter split; keep it strict.
const sentenceEnds = (winner.text.match(/\.\s+[A-Z]/g) ?? []).length + (winner.text.trimEnd().endsWith(".") ? 1 : 0);
if (sentenceEnds !== 1) {
  throw new Error(`entry must be a single sentence, found ${sentenceEnds} ends`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text + "\n", "utf8");
console.log(`winner (${winner.scores.join("/")}, ${chars} chars): ${winner.text}`);
