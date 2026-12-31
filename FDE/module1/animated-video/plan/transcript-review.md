# Transcript review: Week 1, Prompting, Discovery and Evaluations

Profile `fde`. Written 24 December 2026, before gate 1.5. No transcript is locked yet (`--approve` has not been run).

Each row of checks below comes from `build_scenes.py {segment} --no-bundle` and then `check_animate.py {segment} --transcript`. Runtime is narration at 150 words a minute. Each video also has a speaker intro of about 30 s and a voiced outro card of about 35 s; neither is counted here.

## Module totals

| | Plan (gate 1) | Transcripts |
|---|---|---|
| Scenes | 73 | 73 |
| Narration words | 11,240 | 12,406 |
| Runtime | about 75 min | about 82.7 min |

Every segment has the scenes and order the plan gave it. The extra 1,166 words come from teaching scenes that run about 200 to 250 words where the plan budgeted 170 to 190. Every scene still stays under the profile's 150 s cap (the longest is about 100 s). Segment 1 is the only one over the profile's advised 10 minutes (11.0 min; the cap is 12).

## Per segment

| Seg | Title | Script | Provenance | Scenes | Words | Runtime | Checker |
|---|---|---|---|---|---|---|---|
| 1 | How Models Behave | `FDE/animated-video/segment1/source/Segment1_video_script.md` | `FDE/animated-video/segment1/source/Segment1_video_provenance.md` | 10 | 1,654 | 11.0 min | 0 errors, 9 warnings |
| 2 | From Model to Agent | `FDE/animated-video/segment2/source/Segment2_video_script.md` | `FDE/animated-video/segment2/source/Segment2_video_provenance.md` | 8 | 1,334 | 8.9 min | 0 errors, 7 warnings |
| 3 | The Agent Loop | `FDE/animated-video/segment3/source/Segment3_video_script.md` | `FDE/animated-video/segment3/source/Segment3_video_provenance.md` | 8 | 1,360 | 9.1 min | 0 errors, 9 warnings |
| 4 | Goals Before Steps | `FDE/animated-video/segment4/source/Segment4_video_script.md` | `FDE/animated-video/segment4/source/Segment4_video_provenance.md` | 7 | 1,191 | 7.9 min | 0 errors, 6 warnings |
| 5 | Goal, Context, Success | `FDE/animated-video/segment5/source/Segment5_video_script.md` | `FDE/animated-video/segment5/source/Segment5_video_provenance.md` | 8 | 1,328 | 8.9 min | 0 errors, 8 warnings |
| 6 | When a Prompt Suffices | `FDE/animated-video/segment6/source/Segment6_video_script.md` | `FDE/animated-video/segment6/source/Segment6_video_provenance.md` | 7 | 1,230 | 8.2 min | 0 errors, 11 warnings |
| 7 | Discovery as Meta-Prompting | `FDE/animated-video/segment7/source/Segment7_video_script.md` | `FDE/animated-video/segment7/source/Segment7_video_provenance.md` | 8 | 1,472 | 9.8 min | 0 errors, 7 warnings |
| 8 | Building a Gold Set | `FDE/animated-video/segment8/source/Segment8_video_script.md` | `FDE/animated-video/segment8/source/Segment8_video_provenance.md` | 8 | 1,442 | 9.6 min | 0 errors, 7 warnings |
| 9 | Catching Hallucinations | `FDE/animated-video/segment9/source/Segment9_video_script.md` | `FDE/animated-video/segment9/source/Segment9_video_provenance.md` | 9 | 1,395 | 9.3 min | 0 errors, 18 warnings |

The remaining warnings are all of four kinds:
- **No motif.** Every segment has this warning; motifs are optional and the plan sets none.
- **Scene opens without a connector.** These are advisory under narration.md section 15. Every opener reads as a full sentence that carries on from the scene before.
- **Passive voice, false hits.** Segments 3, 6 and 9 have these. Examples: "repeated calls" is an adjective, "was issued" sits inside a quoted sentence, and "is done" is in the landing line given word for word.
- **A five-word label.** In segment 5, "Not what I asked for" quotes the cover line word for word.

## Cross-segment checks

- **Titles:** all nine differ.
- **Frame:** every segment has an agenda and a summary. Segment 1 has the objectives list. The module ends on a `landing` scene (segment 9, scene 9), after the `close` scene.
- **Hand-offs:** each summary's last sentence leads into the next segment by its content:
  - 1 to 2: a model that can act.
  - 2 to 3: the steps inside each pass of the loop.
  - 3 to 4: the instruction the loop receives.
  - 4 to 5: the three parts of a goal-style prompt.
  - 5 to 6: when a prompt is all a problem needs.
  - 6 to 7: finding the client's real problem.
  - 7 to 8: checking a polished page.
  - 8 to 9: the confident statements a gold set never covered.
- **Coverage:** every subtopic in `coverage-matrix.md` reaches the scene it is mapped to.
- **Agendas:** every agenda names the terms its segment defines.
- **Running example:**
  - The insurer case (claims "too slow", complaints rising, regulator asking questions, AI solution wanted within the quarter) is worded the same way in all nine.
  - It never appears on a cover.
  - The stand-in documents carry the same names everywhere: meeting notes, claims export, service standard and complaints register (OD-21). None of the barred documents is named.
- **Things narration must not name:** no document, beat or segment number, and no source described in generic terms. Segment 6 recalls one definition by video title ("the video From Model to Agent"), which is allowed.
- **Terms:** "Forward Deployed Engineer" is said in full. Segment 7 says it in full before "FDE". "Chief operating officer" is said in full before "COO" in every video.
- **Read-aloud pass:** `monologue.py --joins` was run on all nine segments. No join sounds like a new report paragraph.

## Fixes made in this review

- **Segment 7, scene 4:** "a two thousand sixteen critique" became "a twenty sixteen critique", to match how every other year is spoken.
- **"COO" before the full title:**
  - The intros to segments 6, 8 and 9 used "COO" before "chief operating officer". They now say the full title.
  - Segment 8 scene 4 and segment 9 scene 3 now read "chief operating officer, the COO".
  - The segment 6 intro was trimmed by two words to stay at 88.
- **Segment 9, scene 8:** the tagline lost its full stop, to match every other tagline.
- **"Video", not "segment" (your note):**
  - Every agenda is now titled "What this video covers".
  - The video 1 agenda tagline reads "In this video we will".
  - The spoken lines in videos 1, 2, 7, 8 and 9 say "this video" or "the next video".
  - The plans' agenda header is updated to match.
  - All nine were rebuilt and re-checked, with 0 errors.

Segments 6 to 9 were rebuilt and re-checked after these fixes, with 0 errors. The intro checks for segments 6, 8 and 9 are also clean.

## Open flags for the reviewer

1. **Length.** The module runs about 83 minutes against the 75 planned, and segment 1 runs 11.0 minutes. To return to the plan, the teaching scenes would need about 20 to 40 words cut each.
2. **Outros have four cards.** The outro template allows three or four, and most plans listed five principles. Each worker merged or dropped one:
   - Segment 1 drops "a call holds only what is sent".
   - Segment 2 drops the stages principle.
   - Segment 8 folds the short-answer point into the scores card.
3. **Content dropped or held back to fit:**
   - **Segment 1:** the contrast "Count tokens, not words" became "Count tokens".
   - **Segment 4:** S39 is not spoken.
   - **Segment 5:**
     - The "be specific about your end goal" quote (S39) is gone.
     - Two lines about the loop are gone.
   - **Segment 6:** the 54-hour timestamp figures are gone, and no figure is spoken for what over-building costs (the sources conflict).
   - **Segment 7:**
     - S73 and S78 are left out.
     - The comparison to an ordinary file is cut.
   - **Segment 8:**
     - GeneBench (S58) is dropped; its brief does not say whether its percentages are points or relative changes.
     - The point that hard cases come from failures seen in real use (S57) is not spoken.
   - **Segment 9:**
     - The ALCE citation-scoring point is a source note only.
     - The OpenAI example is given without its figures.
4. **Made-up figures, each presented as an example:**
   - The ten-step cap (segment 3).
   - Days 2, 8 and 12 (segment 4).
   - Days 3 and 18 (segment 7).
   - The rates of two dollars and ten dollars per million tokens (segment 1).
5. **Sources marked `monitor`** (recent or single-brief, recheck before release):
   - **Segment 1:** the cloud provider's usage example, a page dated 15 December 2026.
   - **Segment 2:** S23, S28 and S29.
   - **Segment 4:** S40.
   - **Segment 5:** S47.
6. **Date conflict.** Segment 7's brief dates Card's work as 2017 in one place and as 2 September 2016 in its citation. The narration says 2016.
7. **Microsoft is named in segment 2.** The plan said "one cloud provider", but writing.md requires every source to be named.
8. **Places where a personal story would fit,** if the presenter has one:
   - Segment 1: scenes 4 and 8.
   - Segment 3: scene 5.
   - Segment 4: scene 3.
   - Segment 8: scenes 3 and 7.
