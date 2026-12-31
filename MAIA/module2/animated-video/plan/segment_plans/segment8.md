# Segment 8: Testing the Citation Checker

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Written for One Reader. It closes on: Tip: open the source behind the claim the decision rests on, before any other. Hand-off: opening every source by hand does not scale, and a checker can do the first pass.
Next segment: none. This is the final segment, so it carries the module close and the landing.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 7 | Write up findings for a named reader, with every claim cited, and understand why a citation is not proof until someone has opened the source and confirmed the claim |
| 8 | Build a checker that opens each cited source and confirms the claim before the report goes out, and measure how many planted wrong citations it catches on saved runs, but also recognise that planted errors show only the failures you thought of, and so decide what happens to claims it cannot confirm |

## Topic and coverage

Topic (inputs' wording): Evals and guardrails for this week: a checker that opens each source and confirms the claim; testing it on saved runs with planted wrong citations; removing, flagging or handing back claims it cannot confirm

| Subtopic | Scenes |
|---|---|
| a checker that opens each source and confirms the claim | 3, 4, 5 |
| testing it on saved runs with planted wrong citations | 6, 7, 8 |
| removing, flagging or handing back claims it cannot confirm | 9 |

## Terms this segment defines

Citation checker; guardrail; eval (saved run and planted citation are defined in scene 6, where each is first used).

## The experience it opens on

A team adds an automatic check on every citation, and the reports start going out faster. Nobody has measured what the check misses.

## The segment

- LOs: 7, 8. Topic 8, all subtopics.
- Job: build the checker one step at a time, measure it, and decide what happens to the claims it cannot settle.
- Closes on: Summary hand-off goes to the module close. The landing is the last thing heard.
- Folded in: false alarms, correct citations the checker rejects (scene 7); size of the judging model (one sentence in scene 5: a small model for most claims, a larger one where a miss is costly).
- Worked example (one per segment, `example` in the spec): A communications team checks an annual sustainability report before release. It keeps ten saved reports with seven citations each. In each report three citations are swapped for wrong ones and four are left correct: thirty planted, forty correct. The planted ones come in three kinds, ten each: wrong page, changed number, reversed meaning. The checker catches ten, nine and five, which is twenty-four of thirty. It also rejects three of the forty correct ones. After the judging instructions are tightened it catches ten, ten and eight, twenty-eight of thirty. Then a live report cites a page that was edited after the agent read it, a failure nobody had planted. Mirrors the checker in the Market Signal, Competitor Pricing and Supplier Risk items; the function, report, counts and kinds of error differ, and those items plant three citations or use three runs.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; customer support: dishwasher warranty terms; HR: a benefits manual covering twelve offices; factory maintenance: press manuals and fault F-217; legal operations: 900 store leases; fleet operations: grants for van chargers; data platform: a warehouse upgrade decision.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 12 scenes, about 9.9 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | a check nobody has checked | `cover` | reports pass through a green gate at speed; one with a broken link inside passes too, and nothing records it | Reports; Checker; Released; Missed | gemini "Because research agents frequently attach working"; claude "A citation checker is code that" | all three |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define checker, guardrail and eval; Build the checker step by step; Test it with planted citations; Decide what happens to doubtful claims | this plan | none |
| 3 | terms | terms defined | `definition` | a ring holds the checker; the guardrail lights as it acts on a live report, and the eval lights as it scores the checker on stored ones | Citation checker; Guardrail; Eval | claude "An eval measures the checker"; gemini "production pipelines place a verification guardrail" | all three |
| 4 | mechanism | the three steps | `process` | a claim travels three stations: open the page, find the passage, judge whether it supports the claim; each has its own way out | Open the page; Find the passage; Judge the support; Confirmed | claude "Code fetches the page; a string check"; gemini "First, deterministic Python parses each" | all three |
| 5 | mechanism | the checker in code | `excerpt` | about ten lines; the four possible results light up in turn as the voice reaches them | Unreachable; Passage missing; Unsupported; Confirmed | claude "check() fetches the source, tests"; gemini "writes a brief rationale, and emits" | claude, gemini |
| 6 | mechanism | planting wrong citations | `process` | a stored report opens, three of its citations are swapped for wrong ones of three kinds, and it goes back through the checker | Saved run; Wrong page; Changed number; Reversed meaning | claude "Saved runs matter because agents are"; gemini "take saved past runs, deliberately plant" | all three; the case is illustrative |
| 7 | mechanism | reading the score | `comparison` | three bars fill to ten, nine and five of ten; the short one opens to show a sentence with the same words and the opposite meaning | Wrong page; Changed number; Reversed meaning; False alarms | claude "finds the checker catches wrong pages"; gemini "lexical overlap bias (5.3% of LLMAggreFact" | claude, gemini; counts illustrative |
| 8 | click | a perfect score has a blind side | `number` | 27 percent counts up on a ring of real faults; the planted ones light, and a part of the ring stays dark | Real faults; Never matched | claude "Planted errors are a form of mutation"; claude "Planted errors test the failures you" | claude, gemini; 27% claude only |
| 9 | mechanism | three outcomes | `process` | one doubtful claim reaches a fork; what is at stake sends it to one of three ends | Remove; Flag; Hand back | claude "Removing anything unconfirmed protects readers"; gemini "Matching the disposition policy to risk" | all three; the set is a convention |
| 10 | summary | recap | `summary` | the points build one per line, then all stay lit | Open, find, judge; Plant errors and count; A score covers known failures; Stakes decide the outcome | scenes 3 to 9 | none |
| 11 | module close | three readers | `close` | three columns build, one on the line that addresses each reader | Functional professional; Builder; Technical lead | module close below | none |
| 12 | landing | closing thought | `landing` | one sentence builds clause by clause, then holds | none | module close below | none |

MONITOR flags: 27% comes from a 2014 study of software faults and is used here as a comparison; the narration says so (scene 8).
Pronunciations: "Eval" is read "EE val".

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker

## Module close

- Big idea, stated once: a research agent's answer is as good as the passages it was given, and as trustworthy as the check made on its citations.
- After this module, a functional professional can, in their team's workflow: write a research brief that bounds a question, and open the source behind any claim a decision rests on.
- After this module, a developer, analyst or data scientist can, in code: build an agent that answers from documents, measure whether it found the right passage, and test the checker that guards its citations.
- After this module, a technical lead or delivery manager can decide: which approach fits a question, what it costs at volume, and what happens to a claim nobody can confirm.
- Landing line (draft): the next time a report looks finished, pick the sentence that would change your decision, open its source, and read one paragraph further than the quotation.
