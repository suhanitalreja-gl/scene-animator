# Review sheet: videos 1 to 3, Context and Process Mapping

Status on 30 December 2026: built with voice, waiting for the program owner to watch them (gate 2). No MP4 is rendered. Videos 4 to 8 are not animated.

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
