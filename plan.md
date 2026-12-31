# Plan: edit videos in the browser, saved to the files automatically

Status: not started. Written 2026-12-24 on branch `week1-fde`.

## Goal

Double-click one launcher, pick a video, edit its text and visuals on the page. About a second after the last keystroke or drag, the change is on disk. No Save button, no Load, no manual rebuild.

## Decisions to confirm before building

1. **Do word edits made in the editor count as approved?** `check_animate.py` fails when words differ from `approved_transcript.json`. Proposed: yes, update that file automatically for edits made in the editor. Catch: an accidental edit is approved too (undo and git can reverse it).
2. **Which HTML files?** Proposed: only `Segment{N}_video.html`. The key-takeaways pages come from the separate `content-page` skill and would be another phase.
3. **Is there existing "Edit visuals" code?** A feature list for such an editor exists, but the code was not found in the player or on the local branches. If it turns up, start phase 3 from it.

## How it works today

Paths are relative to `.claude/skills/module-animator/`.

- `scripts/build_scenes.py` turns `segmentN.yaml` into `script.json`, the video script, the provenance file, `voice.json`, the HTML and the SRT.
- `scripts/build_preview.py` bundles the player, `scenes.js`, `script.json` and the voice into one HTML file.
- `player/player.js` saves edits to browser `localStorage` only (`saveNow`). The storage key includes the build time, so edits do not carry over to a rebuilt page.
- Voiced pages (`EMB`) make titles and subtitles read-only.
- `merge_player_edits` in `build_scenes.py` keeps only `speed` from the old `script.json`. Any other edit there is lost on rebuild.
- `check_animate.py` fails if `script.json` differs from what the yaml generates.
- A page opened from disk (`file://`) cannot silently write files, so a local server is needed.

FDE Week 1 on the date above: segments 1 and 2 have a voice and an SRT. Segments 3 to 9 are silent drafts, with neither.

## Where each edit is saved

| Edit | Source of truth | Also updated |
|---|---|---|
| Scene title, tagline, subtitle words | `segmentN.yaml` | `script.json`, video script, HTML, SRT |
| Intro words | `intro_outro/Segment{N}_intro.txt` | same |
| Outro words | `intro_outro/outro.yaml` | same |
| Text inside the picture, position, size, colour, line it appears or leaves on, hidden, added elements | `script.json`, per scene: `edits` and `added` | HTML |

`scenes.js` is never changed by the editor.

## Phase 1: local editor server

New files: `scripts/edit_server.py` (standard library plus PyYAML) and `Edit videos.bat` at the repository root.

- The launcher starts the server if needed and opens a page listing the videos.
- The server serves the built HTML with an added flag that turns on server saving. Without the flag, the page behaves as it does today.
- A page opened by double-click checks for the running server and switches to the live version.
- Endpoints: list videos, open a video, save edits, get the current file version, get new voice for a scene.
- Safety: listen on `127.0.0.1` only, check the `Host` and `Origin` headers, require a per-run token on writes, and write only inside known segment folders found through `layout.py`.
- Write to a temporary file and then replace, so a crash cannot leave half a file.

Done when: a change posted from the page reaches `script.json` and survives closing and reopening.

## Phase 2: live text editing

- Unlock titles, taglines and subtitles on the stage and in the side panel when the server flag is on, including in voiced videos.
- Save after a 500 ms pause. Show "Saving", "Saved" or "Failed" with the reason, and keep the typed text on the page if a save fails.
- Change only the edited words in the yaml, using the text positions from `yaml.compose`. Do not dump the whole file, which would lose its formatting and comments.
- When a subtitle changes, rewrite that scene's `narration` too: the subtitle lines joined must equal it.
- Run the existing `validate` before writing. Reject empty lines; warn when a line exceeds 70 characters.
- Rebuild `script.json`, the video script and the HTML in the background.
- Voiced videos: after typing stops, voice only the changed scene again (its text goes to Microsoft's speech service, as in a build), then swap the audio in without a page refresh and update the SRT.
- Silent drafts stay silent.
- Update `approved_transcript.json` if decision 1 is yes.

Done when: a subtitle edited in a voiced video is heard with the new words, and `check_animate.py` reports no new errors.

## Phase 3: visual editing

New file: `player/editor.js`, bundled by `build_preview.py`.

- **Edit visuals button** next to "Subtitles on".
- **Select:** click to select, double-click for a part inside, "Select parent" to go up. Skip hidden elements and groups that hold the whole picture.
- **Move and resize:** drag, corner handle, arrow keys, exact X/Y.
- **Side panel:** text, colour, size, the line it appears or leaves on, hide, delete, reset.
- **Add:** + Text and + Box, appearing on the current line.
- **Undo:** Ctrl+Z, Ctrl+Shift+Z and "Reset scene". Undo is saved like any other edit.

Implementation:

- Give each element an ID from its position in the scene when the scene is first built.
- Store the element's type and original text with each edit. If they no longer match after `scenes.js` is regenerated, skip the edit and list it as a conflict.
- Put each edited element in a wrapper group and apply the override there, so it does not clash with the scene's own animation.
- Apply overrides in `render()` right after the scene's `update()`, on every frame, so preview and MP4 match.
- Keep selection handles outside `#svg`, because the exporter copies everything inside it.

Done when: a move, recolour, retime and added text look the same in the preview, after a reopen and in an exported MP4.

## Phase 4: protect the edits

- Extend `merge_player_edits` to carry `edits` and `added` through a rebuild.
- Make `check_animate.py` accept those two fields but still report other hand edits.
- Send the file version with every save. If Claude or VS Code changed a file meanwhile, refuse the save and reload the page at the same moment in the video. Keep the refused edit visible so it can be reapplied.
- Reload an open page when its yaml, `scenes.js` or `script.json` changes on disk.
- Update `SKILL.md`, which currently says never to edit `script.json` or the HTML by hand.

Done when: a full `build_scenes.py` run after editing loses nothing.

## Phase 5: test and roll out

1. Work on copies of one voiced and one silent video.
2. For each: edit text and visuals, save, reopen, rebuild, run `check_animate.py`, and export a full MP4.
3. Test failures: server stopped mid-edit, no internet for the voice, a file changed outside the page, two tabs on one video.
4. Add `scripts/test_edit_server.py` for yaml edits, version conflicts and blocked paths. Run the existing `scripts/test_*.py`.
5. Commit the current FDE work first. Then rebundle the nine FDE videos with `build_preview.py`, which leaves words and voices unchanged.

## Limits of this version

- Subtitle lines can be reworded, but not added, deleted or split: the animations are tied to line numbers.
- "Appears on line" can delay an element, but not show it before the scene's own animation does.
- Numbers that the animation counts up can be moved and styled, but not retyped.
- Titles and taglines can be reworded, but not moved.
- An existing MP4 does not update itself; export it again.
