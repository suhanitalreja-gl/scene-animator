# Review sheet: videos 1 to 3, Context and Process Mapping

Status on 30 December 2026: built with voice, waiting for the program owner to watch them (gate 2). No MP4 is rendered. Videos 4 to 8 are covered in their own section below.

| | 1. Beyond a Single Prompt | 2. Prompts as Files | 3. Inside a Skill |
|---|---|---|---|
| Video page | [open](../segment1/content/Segment1_video.html) | [open](../segment2/content/Segment2_video.html) | [open](../segment3/content/Segment3_video.html) |
| Script | [script](../segment1/source/Segment1_video_script.md) | [script](../segment2/source/Segment2_video_script.md) | [script](../segment3/source/Segment3_video_script.md) |
| Sources | [provenance](../segment1/source/Segment1_video_provenance.md) | [provenance](../segment2/source/Segment2_video_provenance.md) | [provenance](../segment3/source/Segment3_video_provenance.md) |
| Spec | [yaml](../segment1/source/segment1.yaml) | [yaml](../segment2/source/segment2.yaml) | [yaml](../segment3/source/segment3.yaml) |
| Contact sheets | `segment1/source/_build/sheets/` | `segment2/source/_build/sheets/` | `segment3/source/_build/sheets/` |
| Scenes (plus intro and outro) | 10 | 9 | 10 |
| Subtitle lines, scenes only | 207 | 178 | 210 |
| Words, scenes only | 1,768 | 1,587 | 1,784 |
| Length with intro and outro | 13 min 40 s | 12 min 30 s | 14 min |
| `check_animate.py` | 0 errors, words locked | 0 errors, words locked | 0 errors, words locked |
| `verify.py check` | clean, 8,204 frames | clean, 7,501 frames | clean, 8,421 frames |
| `motion_eval.py` | 10 of 10 balanced | 9 of 9 balanced | 10 of 10 balanced |

The three checks were rerun by the main session on the final builds. It also looked at the end frame of every subtitle line. Nobody has listened to the voice.

Remaining checker warnings are advisory and concern approved words or the unset `motif` field.

## Notes per video

1. No visual defect found. Scene 6 uses five stepped bars instead of one shrinking bar. Scene 7 follows the edited narration, with one engineer's chat instead of three. Node and building names are illustrative.
2. No visual defect found. The picture barely changes in scene 7, line 14 and scene 9, lines 8 and 9. Supplier rows and size values are illustrative.
3. Scenes 3, 6, 7 and 8 carry a grey caption starting "MONITOR:". It is a review marker and must be reworded as "Note:" or removed before release. "Staged Loading" has capitals in the narration, but not in the title of scene 7.

## Before release

- Decide the wording of the four captions in video 3.
- Check the figures listed under "Open points" in [transcript-review.md](transcript-review.md).
- Install ffmpeg on PATH. Voiced rebuilds and MP4 rendering need it; the builds so far used a temporary copy.

## Videos 4 to 8

Built with voice and waiting to be watched. No MP4 is rendered. Their words have no approval record (`approved_transcript.json`), and the edits brought in from Drive have had no review round. The words are the same as in the last commit.

|  | 4. Writing Down Know-How | 5. Sharing Skills Safely | 6. Ten Cases, One Skill | 7. Work That Fits Skills | 8. Measure Before You Build |
|---|---|---|---|---|---|
| Video page | [open](../segment4/content/Segment4_video.html) | [open](../segment5/content/Segment5_video.html) | [open](../segment6/content/Segment6_video.html) | [open](../segment7/content/Segment7_video.html) | [open](../segment8/content/Segment8_video.html) |
| Script | [open](../segment4/source/Segment4_video_script.md) | [open](../segment5/source/Segment5_video_script.md) | [open](../segment6/source/Segment6_video_script.md) | [open](../segment7/source/Segment7_video_script.md) | [open](../segment8/source/Segment8_video_script.md) |
| Sources | [open](../segment4/source/Segment4_video_provenance.md) | [open](../segment5/source/Segment5_video_provenance.md) | [open](../segment6/source/Segment6_video_provenance.md) | [open](../segment7/source/Segment7_video_provenance.md) | [open](../segment8/source/Segment8_video_provenance.md) |
| Spec | [open](../segment4/source/segment4.yaml) | [open](../segment5/source/segment5.yaml) | [open](../segment6/source/segment6.yaml) | [open](../segment7/source/segment7.yaml) | [open](../segment8/source/segment8.yaml) |
| Contact sheets | `segment4/source/_build/sheets/` | `segment5/source/_build/sheets/` | `segment6/source/_build/sheets/` | `segment7/source/_build/sheets/` | `segment8/source/_build/sheets/` |
| Scenes (plus intro and outro) | 11 | 9 | 10 | 10 | 12 |
| Subtitle lines, scenes only | 198 | 180 | 200 | 182 | 208 |
| Words, scenes only | 1,800 | 1,565 | 1,779 | 1,639 | 1,750 |
| Last subtitle ends at | 14 min 06 s | 12 min 17 s | 13 min 43 s | 12 min 34 s | 13 min 39 s |
| `check_animate.py` | 0 errors, words not locked | 0 errors, words not locked | 0 errors, words not locked | 0 errors, words not locked | 0 errors, words not locked |
| `verify.py check` | clean | clean | clean | clean | clean |
| `motion_eval.py` | 11 of 11 balanced | 9 of 9 balanced | 10 of 10 balanced | 10 of 10 balanced | 12 of 12 balanced |

The checks were rerun by the main session on the final builds. It looked at a sample of the contact sheets, not all of them. Nobody has listened to the voice.

Remaining checker warnings are advisory or concern wording that was left unchanged.

### To check while watching

- Video 4: the intro is 126 words against a target of 65 to 88. "Too many files are actually only half" has a filler "actually". Listen for "Chroma".
- Video 5: the vulnerability caption is on scene 8; the plan says 9. File, folder and ward names are illustrative.
- Video 6: "A client may always ask" in the intro reads oddly. "Harmonised" is officially spelled "Harmonized". The pictures only partly carry "95 percent confidence" and "people repair a poor result". Listen for "SkillsBench" and "HS".
- Video 7: "The lawyer is still faster than the forty minutes it took by hand" reads oddly. The cover shows eight unlabelled cards, not the twelve in the plan.
- Video 8: "On the connections map" may read oddly. "Intake team" is an on-screen label for a team the narration does not name.
- Videos 4 to 8 were voiced at the profile's rate of -10%, as configured. The module-animator skill says not to use a negative rate.
