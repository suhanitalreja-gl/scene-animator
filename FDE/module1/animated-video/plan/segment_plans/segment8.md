# Segment 8 plan: Building a Gold Set

Profile: `fde`. Unit: `FDE`. Segment 8 of 9. Topic 8 of the unit's inputs, first half (subtopics 8.1 to 8.4; the split is open decision OD-1). The module-level plan is ../segment-plan.md; this file is the only plan the segment's worker receives.

## 1. Learner-facing title

Building a Gold Set

## 2. Learning objectives

This video carries the first part of learning outcome 8: the gold test-set, fact-level precision and recall, and the limits of a gold set. The second part (what to do about statements the set never covered) belongs to the next topic by content.

- Outcome 8, first part: after this video a learner can explain why a fluent answer still needs a statement-by-statement check (8.1).
- Outcome 8, first part: after this video a learner can describe a gold test-set and an atomic fact, and say what a gold set must contain (8.2).
- Outcome 8, first part: after this video a learner can build a ledger for one answer and compute fact-level precision and recall from it, and read the two scores together (8.3).
- Outcome 8, first part: after this video a learner can say why a gold set is only an indicator of the full scope of the problem, and name its coverage gaps and distribution shift (8.4).

## 3. Conceptual scope

- Topic and subtopics taught (the inputs' wording):
  - 8.1 Why evaluation matters: "looks right" is not the same as "is right"
  - 8.2 Building a gold test set: representative inputs, expert reference answers, and breaking answers down into atomic facts
  - 8.3 Fact-level precision and recall: precision = correct facts stated ÷ all facts stated; recall = gold facts captured ÷ all gold facts; plus scoring and interpreting the tradeoffs
  - 8.4 The limits of a gold set: it is a sample, not the whole problem space, so watch coverage gaps and distribution shift
- Out of scope for this video: the types of hallucination, the checks that find unsupported statements outside the gold set, and the repair of an answer before it is shared. A neighbouring topic teaches those by content. This video ends on the question they answer.
- Deferred work this video must not touch: Evaluating LLM outputs (gold sets, scoring outputs, precision and recall, pass marks, hallucination checks, token tracking per run); the Mentored Learning Session case studies (Business Case Overview and the learner's session work, with the Discovery Brief deliverable). No scene describes the learner's own scoring, the documents supplied to them, a mentor or a deliverable.
- Platform content: none: provider-neutral. No product, model, price or limit is named.
- Assumed from earlier: a model writes the likeliest next words, so fluent errors occur; software testing and evaluation complement each other; the Goal, Context, Success pattern; a symptom differs from a cause. The insurer case is not used in this video; its example is its own (section 10).

## 4. Opening business scenario

A technical failure, no names and no figures. A model's output parses cleanly, reads fluently and still carries wrong statements; schema validation confirms structure only. The cover names the idea with the handle "looks right against is right" and asks how we measure which statements are right. The segment's example, e-commerce support ticket triage (illustrative), first arrives in scene 4.

## 5. Storyline

Well-formed output can still be wrong, so form and correctness are measured separately. Statements are scored one at a time against a gold set: a versioned sample of inputs with vetted reference answers, broken into atomic facts. We consider an illustrative support ticket for an online retailer (late delivery, one cracked mug, two charges, a return request), which a triage model classifies across delivery, payments and returns. We score five output statements against four gold facts and compute fact-level precision and recall from that ledger. Read together, the scores show that an output cut to its two correct statements reaches perfect precision and still misses half the gold facts. The gold set is a sample, so coverage gaps and distribution shift bound what a score can claim. In practice we report misses by category and say what remains untested. That leaves the statements the set never covered.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | Output parses and reads fluently, yet carries wrong statements. Handle: looks right against is right. | `cover` | Five equal grey lines; "Looks right" set against "Is right"; the question under the title. Labels: "Model output", "Looks right", "Is right", "Which lines hold?" | this plan | none |
| 2 | agenda | Four things the video does | `agenda` (4) | Define gold set, atomic fact, precision and recall (four pills); score one ticket triage output; read the two scores together; name what a gold set leaves out | this plan | none |
| 3 | teaching | 8.1: looks right against is right | `comparison` | "Looks right": fluent prose, tidy layout, confident tone. "Is right": each statement supported, outcome checked, human judgement used. Both light on the comparing line | S59, S83, S48 | one brief (ChatGPT) |
| 4 | teaching | 8.2: gold set and atomic fact, then the ticket | `definition` | "Gold set" ring with "Atomic fact" inside; chips "Late delivery", "Damaged item", "Duplicate charge", "Return request"; outside chip "No order number", labelled "Outside the key" | S52, S48, S57 | briefs; ticket illustrative |
| 5 | teaching | 8.3: ledger, precision, recall | `process` | Five statement rows with verdict pills and reasons; gold chips G1 to G4, G2 and G3 hollow and "Missing"; formula frames for precision and recall | S82, S52 | ledger illustrative |
| 6 | teaching | 8.3: read the two scores together | `comparison` | Card "Full output": precision 3 of 5, recall 2 of 4. Card "Two statements": 2 of 2, 2 of 4. Caption on the repaired output | S55, S82 | paper claim and ticket arithmetic |
| 7 | teaching | 8.4: a gold set is a sample | `process` | "All inputs" circle holding "Gold set"; coverage gap; distribution shift drift | S56, S57, S58 (provenance) | S56 documented; categories illustrative |
| 8 | summary | recap | `summary` (4) | Four points build one per line, then light for the hand-off | this plan | none |

## 7. Narration progression

Scene 1 states the failure (well-formed, fluent, partly wrong), names the handle and asks the question. Scene 2 gives the order: terms, scoring one output from customer support, reading the scores, limits.

Scene 3 explains why surface quality is independent of accuracy, then gives the three requirements of correctness: supporting evidence, a verified outcome for agent runs, human judgement. Scene 4 defines the gold set and atomic fact first, then introduces the illustrative ticket and its four gold facts, with the missing order number held outside the key. Scene 5 defines the ledger and scores the five statements, then defines precision and recall and notes that counts are totalled across the set. Scene 6 shows the two failure modes, the two-statement cut, the April 2026 result (named by institution, with its exception) and the repaired output. Scene 7 gives coverage gap and distribution shift, the Dartmouth result, then the ticket-category illustration and reporting of untested categories. Scene 8 restates and hands off to the statements the set never covered.

First definitions: gold set and atomic fact in scene 4; ledger, precision and recall in scene 5.

## 8. Proposed visuals

Palette from the template only. Red, green and yellow appear only on the verdict pills in scene 5 (green for supported, red for unsupported) and nowhere else.

1. Cover: a page of five equal grey lines, then the handle "Looks right" set against "Is right" beside it. The picture shows the experience: a page whose sentences all carry the same weight, so the eye cannot tell which hold. A list of lines would hide the sameness of every sentence.
2. Agenda: four numbered chips, one per line spoken. The definitions chip carries four small pills: gold set, atomic fact, precision, recall.
3. Comparison: two cards facing each other, "Looks right" and "Is right", three short lines each, read left card first. Two cards show that the same paragraph passes one test and can fail the other.
4. Definition: a large label "Gold set" inside a ring, with the small term "Atomic fact" inside the ring, then four ticket-fact chips inside and one chip outside labelled "Outside the key". The ring shows what belongs to the key and what does not.
5. Process: five statement rows read top to bottom, each with a verdict pill and a three-word reason; four gold chips at one side with lines to the statements that capture them; two formula frames underneath. Lines show which statement captured which gold fact, so recall can be seen and counted. At most six objects are lit at once: the rows dim as the gold chips come in.
6. Comparison: two cards, each with two bars (precision, recall) and its fraction. The bars make the reversal visible: the precision bar rises to full while the recall bar stays half. No marker line is drawn: the scene reads the two scores together rather than against a single mark.
7. Process: a large circle, a small circle inside it, a gap, then a drift along a dotted path. Reading order is sample, gap, drift. The circles show a sample against the whole; a list would not.
8. Summary: four lines build one per point; the cover's page sits as a small anchor and lights with the hand-off.

## 9. Animation reveal sequence

1. Cover: the lines appear on the sentence describing the output; the handle on the line naming it; the question on the closing line.
2. Agenda: each chip on the line that speaks its action; the four term pills as named.
3. Comparison: "Looks right" lines on fluent prose, layout and tone; "Is right" lines on evidence, verified state and human judgement; both light on the line about mixed statements.
4. Definition: ring on "gold set", "Atomic fact" on its line, four chips as the reference facts are listed, outside chip on the order number line.
5. Process: one row per statement read; verdict pill on the verdict; gold chips and links on the capture lines, hollow chips on the missing line; formula frames on the two definitions.
6. Comparison: first card on the precision and recall discussion, second on the two-statement cut, caption on the repair.
7. Process: circles on the first line, gap and drift on their definitions; the drift picture holds for the examples.
8. Summary: one point per line; all four light on the hand-off.

## 10. Worked examples

One example, e-commerce support ticket triage. Everything here is illustrative.

1. Ticket (scene 4): the order arrived nine days late, one of two mugs is cracked, two charges appear, and the customer wants to return the cracked mug. Gold facts: G1 late delivery, G2 damaged item, G3 duplicate charge, G4 return request. Verified observation outside the key: no order number.
2. Ledger (scene 5): late delivery (supported, G1); payment failed (unsupported); wants to return a mug (supported, G4); no order number (supported by the observation); refund issued (unsupported). G2 and G3 missing. Precision 3 of 5 (60 percent); recall 2 of 4 (50 percent).
3. Short output (scene 6): G1 and G4 statements only: precision 2 of 2, recall 2 of 4.
4. Repaired output (scene 6): G1 to G4 plus the observation: precision 5 of 5, recall 4 of 4; the cause of the double charge stays unknown.
5. Coverage gap (scene 7): a set of late delivery tickets only reveals nothing about disputed charges; a sale period or new returns policy shifts the mix; report delivery, returns, payments and untested.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S48 | Evaluation best practices, OpenAI Developers | https://developers.openai.com/api/docs/guides/evaluation-best-practices | undated | undated | combine metrics with human judgement; keep the key outside the input (3, 4) | lesson |
| S52 | FActScore (Min et al.), arXiv, EMNLP 2023 | https://arxiv.org/abs/2305.14251 | 2023-05-23 | 2023-10-11 | atomic facts as the unit of scoring (4, 5) | lesson |
| S55 | Beyond Precision: importance-aware recall for factuality evaluation (Jafari, Allan, Iyyer), arXiv | https://arxiv.org/abs/2604.03141 | 2026-04-03 | undated | recall of required facts as a separate measure; models do better on precision than recall (6) | documented |
| S56 | Measuring Distribution Shift in User Prompts and Its Effects on LLM Performance (Seegmiller and Preum), arXiv, ACL | https://arxiv.org/abs/2604.17650 | 2026-04-19 | undated | 192 prompt-shift settings across time, user group and geography showed losses (7) | documented |
| S57 | AI Evals: everything you need to know (Husain and Shankar), hamel.dev | https://hamel.dev/blog/posts/evals-faq/ | 2026-09-18 | 2026-11-28 | build the set from real failures; sample by category (4, 7) | lesson |
| S58 | Narrowing the Complexity Gap in the Evaluation of Large Language Models (GeneBench), arXiv | https://arxiv.org/abs/2602.18928 | 2026-02 | undated | benchmark scores fell under realistic complexity, mean 35.2 percent across 13 models (7) | documented |
| S59 | Enabling LLMs to Generate Text with Citations (ALCE, Gao et al.), arXiv, EMNLP 2023 | https://arxiv.org/abs/2305.14627 | 2023-05-24 | 2023-10-31 | fluency, correctness and citation quality scored separately (3) | documented |
| S82 | Classification: accuracy, precision, recall and related metrics, Google for Developers (ML Crash Course) | https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall | undated | 2026-01-12 | standard definitions behind fact-level precision and recall (5, 6) | lesson |
| S83 | Demystifying evals for AI agents, Anthropic Engineering | https://www.anthropic.com/research/demystifying-evals-for-ai-agents | 2026-01-09 | undated | agent evaluation checks what happened outside the text (3) | lesson |
| S84 | Unit inputs: Week 1 case overview (COO, claims "too slow", rising complaints, regulator, board, no numbers, process detail or named owner), the program | `FDE/module-inputs.md` | 2026-12-24 | n/a | unit case; no longer used in this video | program text |

MONITOR flags: none. S48 is an undated page used for concepts only. S58 is scoped to the coding benchmarks and thirteen models it tested.
Pronunciations: "Precision" and "recall" are plain words. arXiv is read "archive" if a venue is named. The word "ledger" is plain.

## 12. Estimated duration

Earlier estimate, superseded by the measured 1,178 words (about 7.9 minutes): 8.9 minutes at 150 words per minute (1,340 words of narration over 8 scenes). Scene words: cover 130, agenda 90, looks right against is right 190, gold set and atomic fact 190, the ledger 220, the two scores read together 210, limits of a gold set 190, summary 120. Scenes 4 to 7 were trimmed from 220, 250, 240 and 210 by folding, not by cutting subtopic content. Scenes 5 and 6 stay above 190 (220 and 210, both under 90 seconds) because the ledger arithmetic and the three scored versions of the answer need the words. The topic needs this length because four subtopics each need their own scene and the arithmetic needs two: one to build the ledger and one to read the scores together. Shortening either would leave a subtopic untaught, so the length stays under the advised ten minutes without padding.

## 13. Key principles

- A fluent output is a set of statements, and each statement has to hold up on its own.
- A gold set is a versioned sample of inputs with vetted answers, broken into atomic facts, and the key stays outside the model's input.
- Precision counts the statements that hold among those made; recall counts the gold facts the answer captured; we read the two together.
- A short answer can reach perfect precision and still miss half of the gold facts.
- A gold set is a sample, so a high score leaves the uncovered cases unchecked.

## 14. Connection to subsequent learning

The next topic takes the statements this set never covered: the kinds of unsupported statement an answer can contain, the checks that find them outside the key, and the repair of an answer before it reaches the client. The ledger, the two scores and the idea of a sample carry forward: the repaired answer is scored again, and each check reports what it leaves unchecked. The scoring arithmetic and the atomic-fact habit are the concepts the later practice work on scoring answers rests on. Narration never says this; it closes on a one-clause hand-off by content.
