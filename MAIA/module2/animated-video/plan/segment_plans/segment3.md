# Segment 3: Choosing Your Chunks

Module: Research and Reporting Agents. Written for the worker of this segment alone: everything the segment needs is in this file. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Answers From Your Documents. It closes on: Tip: ask the agent one question your documents cannot answer, and see whether it says so. Hand-off: the passages it can return depend on how the documents were cut up.
Next segment: Finding the Right Passage. It opens on: The right page is in the index, the agent answers fluently, and the answer is wrong. The team rewrites the prompt for a week, and the page never reached the model.
Refer to other segments by content or title, never by number. In narration and on screen, say "video", never "segment".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 3 | Understand how chunking (chunk size, overlap, document structure) decides what the agent can find, and choose an approach for a document set by comparing what each one retrieves |

## Topic and coverage

Topic (inputs' wording): Chunking: chunk size and overlap; splitting by document structure; comparing what each approach retrieves

| Subtopic | Scenes |
|---|---|
| chunk size | 4 |
| overlap | 5, 9 |
| splitting by document structure | 6 |
| comparing what each approach retrieves | 7, 8 |

## Terms this segment defines

Chunk; chunk size; overlap.

## The experience it opens on

An agent returns the correct number from the correct document and it is useless, because the heading that said what the number applies to was cut away.

## The segment

- LOs: 3. Topic 3, all subtopics.
- Job: show how size, overlap and structure limit what can be found, and how to choose between two ways of splitting by testing both.
- Closes on: Tip: read ten chunks from your own index before tuning anything. Hand-off: a good chunk still has to be found among thousands.
- Folded in: contextual chunk summaries, a model-written line that says where each chunk came from (one sentence in scene 6); code for the two ways of splitting (kept out so that the comparison has room).
- Worked example (one per segment, `example` in the spec): An HR team indexes a 140-page benefits manual that covers twelve offices. Parental leave is twenty weeks in Lisbon and twenty-six weeks in Dublin, in one table under the heading Parental leave by office. Fixed-size chunks return the row without its heading. On twenty staff questions, fixed-size chunks bring back the right section for twelve and section-based chunks for seventeen. Mirrors the Policy Q&A Agent's comparison; there the choice is between two chunk sizes over finance policies, and here it is between fixed size and sections over an HR manual.
- The example is a case to consider, never a reported event. It appears only after the concept it illustrates, and never in the cover.
- Examples other segments use, not to be reused here: sales: forty target accounts and their finance chiefs; customer support: dishwasher warranty terms; factory maintenance: press manuals and fault F-217; legal operations: 900 store leases; fleet operations: grants for van chargers; data platform: a warehouse upgrade decision; communications: an annual sustainability report.
- Reason for reusing one (`example_reuse`): none.
- Estimated length: 10 scenes, about 8.8 minutes.

Briefs: `research-brief-claude`, `research-brief-chatgpt`, `research-brief-gemini`, cited below by name and the first words of the passage.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | problem | a number without its heading | `cover` | a page is cut in two between a heading and its table; the half that comes back holds numbers with no name | Heading; Table; Cut; Returned piece | claude "fixed 200-word chunks split the table"; gemini "if each card holds a single sliced sentence" | all three |
| 2 | agenda | video agenda | `agenda` | numbered chips appear as each item is spoken; the definitions item shows its terms as pills | Define chunk, chunk size and overlap; Weigh small chunks against large; Split on headings and sections; Compare what each approach retrieves | this plan | none |
| 3 | terms | terms defined | `definition` | a strip of text sits in a ring; one block lights as the chunk, a bracket marks its size, and a shared band marks the overlap | Chunk; Chunk size; Overlap | claude "Chunking is cutting documents into the pieces"; gemini "Three levers shape those passages" | all three |
| 4 | mechanism | size trade-off | `comparison` | the same page is cut into slivers on one side and into one large block on the other; the needed line glows alone in the first and is buried in the second | Small chunks; Large chunks; Loses context; Dilutes the match | claude "Small chunks are precise but lose context"; chatgpt "Smaller chunks mean more granular hits" | all three |
| 5 | mechanism | overlap | `process` | a window slides along a line of text; a sentence falls across the cut, then the window steps back and catches the sentence whole | First chunk; Cut sentence; Step back; Whole sentence | claude "A fixed-size chunker walks through text"; chatgpt "This means a 2000-token document" | all three; the 800/400 default is MONITOR |
| 6 | mechanism | structure | `comparison` | one manual page is cut by a ruler on one side and along its headings on the other; only the second keeps the heading with its table | Cut by length; Cut by section; Heading lost; Heading kept | claude "On German statutes, retrieval at native subsection"; gemini "blind fixed cuts sever JSON" | claude, gemini; the statutes result claude only |
| 7 | mechanism | setting up the comparison | `process` | twenty questions, each tagged with its correct section, run through two indexes of the same manual, and a tick or a gap lands for each | Twenty questions; Correct section; Two indexes; Found or missed | claude "Index the same documents both ways"; gemini "reinforcing why teams must evaluate competing chunkers" | all three |
| 8 | mechanism | reading the result | `comparison` | two score bars rise to twelve and seventeen of twenty; three of the misses open to show why they failed | Fixed size; By section; Twelve found; Seventeen found | chatgpt "They should test retrieval quality on sample"; claude "No chunk size is" | illustrative case |
| 9 | click | more overlap has a price | `comparison` | two result piles from one test: heavy overlap finds slightly more and brings noticeably more irrelevant text with it | No overlap; Half overlapped; Found; Irrelevant text | gemini "In Chroma's chunking technical report"; gemini "Heavy overlap (such as 50%) bloats" | gemini only, MONITOR |
| 10 | summary | recap | `summary` | the points build one per line, then all stay lit | Only chunks come back; Size trades focus for context; Sections keep meaning together; Test on your own questions | scenes 3 to 9 | none |

MONITOR flags: OpenAI's 800/400 default (scene 5); Chroma's figures (scene 9). In scene 9 the two settings differ in size as well (200 and 250 tokens): the narration says so in a clause.
Pronunciations: "Chroma" is read "KROH mah".

## Deferred: no scene, no narration

- Hands-on exercises: Policy Q&A Agent over Internal Documents; Market Signal Research Agent
- Take-home: Supplier Risk Research Agent
- Mentored Learning Session (MLS) Case Studies: Competitor Pricing Brief with a Claim Checker
