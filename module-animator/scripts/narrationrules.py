"""narrationrules.py: the narration rules every program shares (references/writing.md), plus the optional rule packs
a profile switches on with `rule_packs` (PACKS below). Taken from ainp-module's check_segment.py and textrules.py.
"""
import re

from textrules import EYE_OPENER  # noqa: E402

# The learner has the video and nothing else (writing.md, "Narration: what the listener has").
SPEECH_VERB = r"(says|said|say|has|have|had|gives|gave|dates|puts|put|reads|states|stated|reports|reported|found|finds|calls|called|could not|cannot|can't|couldn't|marks|notes|noted)"
PRODUCTION = [
    (r"\bbriefs?\b", "brief"),
    (r"\breconciliation\b", "reconciliation"),
    (r"\bprovenance\b", "provenance"),
    (r"\bmonitor\b", "MONITOR"),
    (r"(^|[.;:,] *)(so |and |then |please |do )?verify\b", "verify (as an instruction)"),
    (r"\bbefore (you )?(publish|publishing|recording|record)\b", "before publishing"),
    (r"\bpublish date\b", "publish date"),
    (r"\bflag(ged)? on this slide\b", "flag on this slide"),
    (r"\bthe flag on\b", "the flag"),
    (r"\bthe (production|current) build\b", "the build"),
]
GENERIC_SOURCE = [
    (r"\b(one|two|three|a|another|the|all three|both|each|every|no|neither) (account|report|source|write-?up|record|document)s?\b(?! (page|number|details|settings|holder|takeover|manager|card|type))[^.;]{0,40}?\b" + SPEECH_VERB + r"\b", "one report says"),
    (r"\bthe primary sources?\b", "the primary sources"),
    (r"\bone of them (says|calls|dates|puts|reads|has)\b", "one of them says"),
    (r"\bthe record (says|shows|has)\b", "the record says"),
    (r"\bunreconciled\b", "unreconciled"),
    (r"\bsingle[- ]source\b", "single-source"),
]
ARC = [
    (r"\b(the|this|our|a) (click|landing|hook|beat|arc|reversal|hand-?off|module close) (for|of|in|on) (this|the) (segment|module|slide)\b", "the click for this segment"),
    (r"\bclick for this\b", "click for this"),
    (r"\b(that|this|here) is (the|our) (click|landing|hook|reversal|hand-?off)\b", "that is the click"),
    (r"\bthe (landing|hand-?off|module close)\b", "the landing"),
]
NUMBER_WORD = r"(one|two|three|four|five|six|seven|eight|nine|ten|\d+)"
SEGMENT_NUMBER = [
    (r"\bsegments? " + NUMBER_WORD + r"\b", "segment three"),
    (r"\b(first|second|third|fourth|fifth|sixth|seventh) segment\b", "the third segment"),
    (r"\bsegment number\b", "segment number"),
]
HANDS_ON = [(r"\bhands[- ]on\b", "hands-on")]

# ---------------------------------------------------------------------------
# Rule packs: a profile lists the ones it wants in `rule_packs`. Each applies to narration and on-screen text.
# ---------------------------------------------------------------------------
# Course conventions are stated, never labelled (profiles/ainp/writing.md).
COURSE_LABEL = [
    (r"\b(the|this|our) course'?s?\b(?! of (action|events|treatment|study|the))", "the course / the course's"),
    (r"\bcourse (framework|template|rule|convention|guidance|material)s?\b", "course framework"),
    (r"\b(the|our|this) framework'?s\b", "the framework's"),
    (r"\bthe framework (says|calls|gives|treats|recommends|adds|lists|sets|puts|names|uses|defines|asks)\b", "the framework says"),
    (r"\brules? of thumb\b", "rule of thumb"),
    (r"\bno outside source\b", "no outside source"),
]
# Enterprise readers do not work in developer file formats (profiles/ainp/writing.md).
DEV_FORMAT = [
    (r"\bmark ?down\b", "markdown"),
    (r"\bjson\b", "JSON"),
    (r"\bya?ml\b", "YAML"),
    (r"\bxml\b", "XML"),
    (r"\bhtml\b", "HTML"),
    (r"\bcode blocks?\b", "code block"),
    (r"\.md\b", ".md file"),
]
PACKS = {
    "course_label": (COURSE_LABEL, "labels a course convention"),
    "dev_format": (DEV_FORMAT, "developer file format"),
}


def scan_packs(text, packs):
    """Every hit of the named rule packs in a block of text: list of (kind and rule, matched text)."""
    low, hits = text.lower(), []
    for name in packs:
        group, kind = PACKS[name]
        for pat, rule in group:
            m = re.search(pat, low)
            if m:
                hits.append((f"{kind} ({rule})", text[max(0, m.start() - 20):m.end() + 20].strip()))
    return hits
# Openers that announce a topic instead of saying something: "Now the word separate, ...",
# "Four rows of vendor results.", "Three shapes, and the middle one ...".
TOPIC_OPENER = re.compile(
    r"^(now|next|then|first|second|third|finally|so),? (the|a|an|one|two|three|four|five|six|seven|eight|nine|ten) \w+"
    r"|^(one|two|three|four|five|six|seven|eight|nine|ten|\d+) [\w-]+( [\w-]+)?,",
    re.I,
)



def label_opener(nar):
    """First sentence of a narration paragraph, if it reads as a label rather than speech.

    Returns (sentence, reason) or None. Heuristic, so the caller records a warning.
    """
    text = nar.strip()
    if not text:
        return None
    m = re.match(r"(.+?[.!?:])(\s|$)", text)
    first = m.group(1).strip() if m else text
    words = first.split()
    if first.endswith(":"):
        return first, "ends with a colon"
    if EYE_OPENER.match(first):
        return first, "eye-direction opener"
    if len(words) < 8:
        return first, f"{len(words)} words"
    if TOPIC_OPENER.match(first):
        return first, "topic announcement"
    return None




def snippet(body, m, pad=12):
    return body[max(0, m.start() - pad):m.end() + pad].strip()
