# Review sheet: videos 1 to 9

Built 24 December 2026. No MP4 has been rendered; that follows your approval.

Each video's files are in `FDE/animated-video/segment{N}/`: page `content/Segment{N}_video.html`, spec `source/segment{N}.yaml`, script `source/Segment{N}_video_script.md`, provenance `source/Segment{N}_video_provenance.md`, frames `source/_build/sheets/`.

| Video | Title | Length with intro and outro | Checker | Verify |
|---|---|---|---|---|
| 1 | How Models Behave | about 13.4 min | 0 errors, locked | clean |
| 2 | From Model to Agent | about 10.3 min | 0 errors, locked | clean |
| 3 | The Agent Loop | 10.2 min | 0 errors, locked | clean |
| 4 | Goals Before Steps | 10.1 min | 0 errors, locked | clean |
| 5 | Goal, Context, Success | 10.7 min | 0 errors, locked | clean |
| 6 | When a Prompt Suffices | 10.0 min | 0 errors, locked | clean |
| 7 | Discovery as Meta-Prompting | 11.7 min | 0 errors, locked | clean |
| 8 | Building a Gold Set | 11.1 min | 0 errors, locked | clean |
| 9 | Catching Hallucinations | 10.8 min | 0 errors, locked | clean |

Videos 3 to 9: a separate reviewer read the frame sheets (not the intro sheets), found clipped or covered text, blank stretches and pictures lagging the narration, and re-checked the fixes.

## Wording to decide (approved words, left unchanged)

- **Video 5, scene 3:** "whom it writes for" sits oddly just after naming the compliance officer.
- **Video 6, scene 5 tagline:** "Each signal points somewhere different", but the narration sends the signals mainly to a fixed workflow or code.
- **Video 8:** "As with the IT service desk" relies on the viewer remembering video 2.
- **Video 9:** the spec's `text` field still says "success line"; the screen and voice say "success criterion".

## Check before release

- **Audio.** Nobody has listened to the voice. Check present-tense "read" (mapped to "reed") in particular.
- **Voice pace.** The profile slows the voice by 10% (`edge_rate: "-10%"`), which the skill advises against. At normal pace every video would be shorter.
- **Recent sources.** Claims captioned with a source and date need rechecking, including video 1 scene 9, video 2 scenes 3 and 6, and the undated Anthropic success-criteria page in video 5 scene 5.
- **Source captions.** Video 6 scenes 3 to 5: the captions support only part of each scene; the lists are program practice.
- **Sources entries.** Video 7: the cover line "It's too slow." has no entry (illustrative), and the IIBA caption's copyright year comes from the plan.
- **On-screen wording added by animators.** Some pictures carry short labels or questions that are not in the narration (for example video 5 agenda, video 7 scene 8). Read them as you watch.
- **Outro.** The gray box bottom right is the avatar placeholder. In videos 3 and 5 to 9 the first outro line shows only the title and that box.

## Videos 1 and 2 (from the earlier review)

- **Video 1:** near the 12-minute teaching limit; pictures only partly carry statelessness and batch-invariance (the claim-number example now has its own picture); scene 10's tagline omits "at least"; scene 4 line 6 breaks the contrast style rule (approved wording).
- **Video 2:** weak pictures at scene 4 lines 9 to 11 and scene 7 lines 21 and 22; scene 1 does not show "I'll check that for you" as planned.

## Notes

- Warnings in all videos: no motif (optional); scenes open without a connector (advisory); a few passive-voice flags in locked wording.
- ffmpeg is not installed on this machine; the builds used a temporary copy.
