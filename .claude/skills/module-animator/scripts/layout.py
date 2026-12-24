"""
layout.py: where a segment's files live.

A new segment is split into three folders:

    segment{N}/content/   the finished files: Segment{N}_video.html, .srt, .mp4 and the reading page (.html, .pdf)
    segment{N}/scenes/    scenes.js, script.json, voice.json, intro_outro.js
    segment{N}/source/    everything else: the yaml, intro_outro/, the video script, provenance,
                          approved_transcript.json, content_page/ and _build/

A segment is split when it has a `source/` folder. A segment built before this layout has none and keeps every file
where it was, so all three helpers below then answer with the segment folder itself.
"""
from pathlib import Path


def root(path):
    """The segment folder, from the segment folder, its source/ folder or the spec yaml."""
    p = Path(path).resolve()
    if p.is_file():
        p = p.parent
    return p.parent if p.name == "source" else p


def is_split(path):
    return (root(path) / "source").is_dir()


def source(path):
    r = root(path)
    return r / "source" if is_split(r) else r


def content(path):
    r = root(path)
    return r / "content" if is_split(r) else r


def build_dir(path):
    return source(path) / "_build"
