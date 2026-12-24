# Review sheet: videos 1 and 2

Built 24 December 2026. Videos 3 to 9 are not built. No MP4 has been rendered; that follows your approval.

| | Video 1: How Models Behave | Video 2: From Model to Agent |
|---|---|---|
| Page | `FDE/animated-video/segment1/content/Segment1_video.html` | `FDE/animated-video/segment2/content/Segment2_video.html` |
| Spec | `segment1/source/segment1.yaml` | `segment2/source/segment2.yaml` |
| Script | `segment1/source/Segment1_video_script.md` | `segment2/source/Segment2_video_script.md` |
| Provenance | `segment1/source/Segment1_video_provenance.md` | `segment2/source/Segment2_video_provenance.md` |
| Sheets | `segment1/source/_build/sheets/` | `segment2/source/_build/sheets/` |
| Scenes (without intro and outro) | 10 | 8 |
| Subtitle lines (without intro and outro) | 193 | 143 |
| Narration words | 1,509 | 1,182 |
| Length with intro and outro | about 13.4 min | about 10.3 min |
| Checker | 0 errors, words locked | 0 errors, words locked |
| Verify | no overlaps, nothing out of bounds | no overlaps, nothing out of bounds |

## Defect notes

- **Video 1:** the teaching part is at about the 12-minute limit. The pictures only partly carry the claim-number split, digit grouping, statelessness and batch-invariance. Scene 10's tagline omits "at least". In scene 9 the source caption sits close under the cost figure.
- **Video 2:** weak pictures at scene 4 lines 9 to 11 and scene 7 lines 21 and 22. Scene 1 does not show the quoted line "I'll check that for you" as the plan had it.

## Remaining warnings

- No motif (optional).
- Scenes open without a connector (advisory).
- Video 1, scene 4, line 6: "likelihood, not factual accuracy" breaks the contrast style rule. It is approved wording, so it was left.

## For the reviewer

- **Source captions.** The workers first drew "MONITOR: recheck before release" on screen. These now read as plain source and date lines. The claims still need rechecking before release: video 1 scene 9; video 2 scenes 3 and 6.
- **Voice pace.** The profile sets the voice 10% slower (`edge_rate: "-10%"`), while the skill advises against slowing it. At normal pace both videos would be shorter.
- **Plan deviations.** Video 1 adds visuals beyond the plan in scenes 1 and 3 to 9, and words the scene 5 takeaway differently. Video 2 adds a few tags and changes some phases in scenes 1 to 4 and 7.
- **Audio.** Nobody has listened to the voice yet.
- **Intro.** The built-in voice now speaks the intro over the video title, with subtitles (`intro_voice: true` in the FDE profile).
- **Rebuilds.** ffmpeg is not installed on this machine; the builds used a temporary copy.
