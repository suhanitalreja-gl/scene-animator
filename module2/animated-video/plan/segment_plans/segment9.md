# Segment 9: Testing the Checker

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Writing for One Reader. It closes on a tip (before writing, fill one line: who reads this, and what will they decide) and hands off: a checker we now run twice had better be one we've tested.
Next segment: none. This is the final segment, so it carries the module close and the landing.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR agent's research runs on the new parental-leave minimum, saved so the checker can be tested on them. Introduce it as a case to picture.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 7 | Test the checker on saved runs with planted wrong citations and report how many it caught. |

Status: Partly supported in claude's audit (small evals are sourced; planting is not). Gemini's text supports balanced test sets through Anthropic's eval guide. Chatgpt treats it as general eval practice. Planting wrong citations is stated as practice and never labelled.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 9. Evals and guardrails for this week: testing the checker on saved runs with planted wrong citations | evals and guardrails; saved runs; planted wrong citations; reporting what it caught | 3 (eval, saved run, planted citation; the checker as a guardrail), 4 and 5 (the harness), 6 (catch rate with false-alarm rate), 7 (realistic plants; rerun on every change), 8 (how many cases, which judge) |

## Terms this segment defines

eval, saved run, planted citation (scene 3, in that order). "Saved run" is also called a trace. Say once: "a saved run, which builders call a trace". "Guardrail" is said in plain sense: a check that stands between the agent and the reader. "Catch rate" and "false-alarm rate" are defined in scene 6, after the example.

## The experience it opens on

The checker has been running for a month and has flagged nothing. Everyone reads that as good news. But a checker that is switched off also flags nothing, and so far nobody has a way to tell the two apart. Gemini's comparison can be used: a fire drill, or a smoke alarm nobody has tested.

## The segment

- **LOs:** 7.
- **Topic:** 9, all subtopics.
- **Job:**
  - Define the eval and its parts.
  - Build the harness: freeze, plant, run, count.
  - Show the code.
  - Show why the catch rate needs a false-alarm rate beside it.
  - Make the plants realistic.
  - Decide how many cases and which judge.
  - Close the module.
- **Opens on:** a month with no flags.
- **Closes on:** the summary, then the module close (three readers), then the landing: open the third footnote.
- **Folded in:**
  - "Start with about twenty cases" (Anthropic) goes into scene 8's narration, along with the 30% to 80% prompt-tweak swing.
  - Judges reversing 49% of decisions under conversational challenge gets one sentence in scene 8.
  - The CI rerun gets one sentence in scene 7.
- **Running example:** the HR agent's saved runs in scenes 4 to 6. Scene 7 adds a data case (a CI job).

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | a month with no flags | `cover` | A calendar flips through thirty days. Each day the checker card shows a green "0 flagged". Beside it, an identical card with its power switch off also shows "0 flagged", and the two cards cannot be told apart. | Checker; 0 flagged; Switched off | gemini "testing a citation checker on saved agent runs with planted wrong citations works like a fire drill" | one brief (gemini) for the framing; the case is this plan's own |
| 2 | agenda | segment agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define eval, saved run and planted citation; Build the test: freeze, plant, run, count; Report catch rate and false alarms together; Make the planted errors realistic; Decide how many cases and which judge | this plan | none |
| 3 | teaching | terms defined | `definition` (framing ring, three terms) | A folder of past research runs is frozen under glass, holding the claims and the page text exactly as fetched; that is a **saved run**. One claim's citation is then deliberately swapped for another page, and a small red pin marks it; that is a **planted citation**. A ring closes around the folder and the checker, with an answer key beside them; that ring is the **eval**. | Saved run; Planted citation; Answer key; Eval | claude "An eval is a repeatable test with a known right answer"; gemini "An evaluation (eval) is a repeatable, automated test suite"; gemini "First, saved fixtures freeze the exact drafted claims" | three briefs |
| 4 | mechanism | the harness in four steps | `process` (4 steps) | A dotted path with four stations. Freeze (saved runs locked). Plant (a few citations swapped, a number changed, one dead link added, each marked in a hidden key). Run (the checker reads every case, planted and clean alike). Count (the key is revealed and caught pins turn green). Twenty saved runs and twenty planted errors enter. | Freeze; Plant; Run; Count | gemini "Mechanically, a week-level eval harness combines four components"; claude "The code saves each run's claims and URLs. A script plants errors" | three briefs (chatgpt in outline) |
| 5 | mechanism | the harness in code | `excerpt` (15 lines) | A panel holds `run_checker_eval`. Callouts fade in one group at a time: `flagged = ... != "supported"`; the planted branch adds to caught; the clean branch adds to false flags; the two rates returned together. | Planted: caught?; Clean: wrongly flagged?; Two rates | gemini "The minimal Python excerpt below implements a balanced eval harness"; claude "Code excerpt (plain Python harness; calls `check()` from Topic 7)" | two briefs |
| 6 | click | catch rate alone rewards a checker that rejects everything | `comparison` | Two cards face each other. "Rejects everything" catches 20 of 20 planted errors, a full green bar, then its second bar fills red: 140 of 140 good citations flagged. "Our checker" catches 17 of 20, and its second bar is a sliver: 3 of 140. The terms **catch rate** and **false-alarm rate** label the two bars once both cards are built. | Rejects everything; Our checker; Catch rate; False-alarm rate | gemini "preventing a trivial 'reject everything' checker from scoring 100%"; claude "Operations: a team runs 20 saved supplier-research runs with 20 planted errors. The checker catches 17 and falsely flags 3 of 140" (illustrative; "supplier" dropped) | two briefs; the case is illustrative, so introduce it as a case to picture |
| 7 | mechanism | easy plants flatter the checker | `comparison` | Two cards face each other. "Easy": a claim paired with a random, unrelated page, caught at once. "Realistic": the right page with the wrong number, and the right page in an outdated version, which slip past more often. A data case follows: a CI job reruns the test whenever the checker's prompt or model changes, and fails the build when the catch rate drops. | Random swap; Right page, wrong number; Outdated version; Rerun on every change | claude "Random URL swaps are easy to catch. Subtler plants"; claude "Catching easy plants overstates real-world performance"; claude "a CI job reruns the harness whenever the checker prompt or model changes"; gemini "planted mutations inject realistic citation errors" | two briefs |
| 8 | decision | how many cases, and which judge | `number` | "13.6%" counts up, labelled "verdicts that flip when the same judge runs again". It then counts down to "about 5%" as the runs per case grow from one to eleven. A small line follows: start with about twenty cases and grow, and keep the judge separate from the model that wrote the report. | 13.6%; About 5%; Eleven runs; Start with twenty | gemini "a single-trial judge at temperature = 1.0 exhibited a 13.6% mean flip rate"; claude "It used 'about 20 queries', noting that a prompt tweak can move success 'from 30% to 80%'"; claude "A model judging its own output can share its blind spots"; gemini "judges with 99% neutral repeat stability still reversed 49% of decisions" | gemini for the flip rates (2026 study); claude for twenty cases; two briefs on the separate judge. MONITOR |
| 9 | summary, landing (beat) | recap | `summary` (5) | The points build one per line, then all stay lit. The small frozen folder with one red pin (the running anchor) sits beside the list. | An eval needs a known right answer; Freeze, plant, run, count; Report caught and false alarms together; Plant the hard errors too; Run each case more than once | scenes 3 to 8 | none |
| 10 | module close | three readers | `close` (3 columns) | Three columns at 340, 960 and 1580 build one per reader as the narration addresses each. The tagline carries the big idea. column heads: In the team's workflow; In code; As a decision. Items: Write the scope, read the checker's log; Build retrieval, checker and test; Set candidates, reviews and pass rates | the module plan's close block | none |
| 11 | landing | one small habit | `landing` | The sentence builds clause by clause, then holds as the last thing on screen: "Open the third footnote." | Open the third footnote | seed "Open two or three cited sources and confirm they say what the AI claims" | seed |

MONITOR flags:

- Scene 8: the 13.6% flip rate at one trial and about 5% over eleven (2026 study); judges reversing 49% under challenge (2026 study); Anthropic's 30% to 80% swing.
- Scene 6 carries no MONITOR: its figures (17 of 20, 3 of 140) are illustrative, so the scene needs a `sources` entry marked as an illustrative case from claude.

Pronunciations: CI: C I; eval (EE val).

## Module close

- **Big idea (tagline, about 65 characters):** "Trust the agent that finds, cites, and passes a tested checker." The narration states it once in full: a research agent is worth trusting when it finds the right passage, cites it, and survives a checker that we have tested ourselves.
- **A functional professional can, in their team's workflow:** write a research scope before the agent searches, and ask for the checker's log before acting on a cited report.
- **A developer, analyst or data scientist can, in code:** build retrieval from chunks, embeddings and a reranker, add a checker that opens every source, and measure both on saved runs.
- **A technical lead or delivery manager can decide:** how many candidates to rerank, which unconfirmed claims go to a person, and what catch rate and false-alarm rate a checker needs before its reports go out.
- **Landing line, under sixty words of narration:** the next time a report arrives with footnotes, open the third one. That single habit is the whole checker, done by hand, and now we know how to build the version that never gets tired.

The three takeaways describe what the learner can now do. They never describe or refer to the deferred work.

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent. Its "test the checker on at least three saved runs with planted wrong citations and record its catch rate" is the learner's work. This segment teaches the method on the HR running example and never refers to that assignment, its runs, its marks or its procurement domain.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker. Its live planting of three wrong citations is never described.

The words "hands-on" never appear.
