# Segment 6: Scoping the Web

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Best Passages First. It closes on a tip (widen the first search before buying a bigger reranker) and hands off: our own documents only hold part of the answer, and the rest is on the web.
Next segment: Checking Every Citation. It opens on a fluent, footnoted answer whose third footnote, once opened, says something different.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR team's agent. In this segment the Head of People asks whether a new statutory parental-leave minimum, announced last month, changes the handbook policy. The handbook cannot know. Introduce it as a case to picture; the brief's pseudonym (Priya Shah) is never spoken, so say "the Head of People".

## Vocabulary for this segment

The checker bans the word "brief" in narration. The four-field document that scopes a web search is called the **research scope**, in narration and on screen. Never say "brief", "research brief", "memo brief" or "briefing".

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 4 | Write a research brief that scopes a web search by question, source authority, time window and exclusions. |

Status: Partly supported (claude: domain filters exist, no time-window filter found). Gemini's text agrees. Chatgpt treats the scope as best practice and claims date filters exist, which is contradicted. The four-field scope is stated as practice and never labelled as the course's.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 6. Extending to the web: collecting and checking the right pages first; reusing the same steps; the research brief (question, source authority, time window, exclusions) | the research brief and its four fields; reusing the same steps; collecting and checking the right pages first | 3 (research scope, four fields), 4 (same steps), 5 (collect and check pages first), 6 and 7 (enforcing each field) |

## Terms this segment defines

research scope, source authority, time window (scene 3; the scope's other two fields, question and exclusions, need no definition).

## The experience it opens on

The Head of People's question goes to the web with no scope. Back come a three-year-old blog post, a law-firm summary of a different country's rule, and a forum thread. All are confident, and none is the regulator.

## The segment

- **LOs:** 4.
- **Topic:** 6, all subtopics.
- **Job:**
  - Define the research scope and its four fields.
  - Show that the same loop runs on the web, with search then fetch.
  - Show why pages are collected and checked before they are read.
  - Show how each field is enforced in code.
  - Show the one field no tool enforces.
- **Opens on:** the unscoped search results.
- **Closes on:** a small tip (write the exclusions line first, since it is the one people forget), then the hand-off: the pages come back with citations attached, and a citation still has to be opened.
- **Folded in:**
  - Prompt injection, as one or two sentences in scene 6. OWASP ranks it first among LLM risks. A fetched page can carry hidden instructions, so an agent that reads the web holds no send or write tools.
  - Anthropic's web fetch cannot read pages rendered with JavaScript: one sentence in scene 6.
  - Search pricing ($10 per 1,000 searches on Anthropic; Gemini's first 5,000 a month free, then $14 per 1,000): one sentence in scene 6, with MONITOR.
- **Running example:** the HR agent and the Head of People. Scene 5 adds a data case: an engineer finding a library's breaking changes, allowed only the project's docs and changelog.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | the unscoped search | `cover` | The Head of People's question leaves the handbook shelf (which has no answer) and goes to a web search. Three page cards drop in: "Blog, 2023", "Law firm, other country", "Forum". Each has a confident tick, and none carries a regulator badge. | New leave rule; Web search; Old blog; Wrong country | claude "For Priya Shah, Head of People" (role only); claude "an agent searching the web for context that only exists in Slack is doomed from the start" (the inverse case); gemini "replaces a vetted internal repository with an uncurated, fast-changing" | two briefs |
| 2 | agenda | segment agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define research scope, source authority and time window; Run the same loop on the web; Collect pages, then check who published them; Enforce each field in the tool or in code; Find the field no tool enforces | this plan | none |
| 3 | teaching | terms defined | `definition` (framing card, four fields) | A card fills one field per line for the Head of People's question. Question: "Does the new statutory minimum change our parental-leave policy?" **Source authority**: "the labour ministry and the official gazette". **Time window**: "announced in the last three months". Exclusions: "blogs, law-firm commentary, other countries". When it is full, the card is labelled **research scope**. | Question; Source authority; Time window; Exclusions | claude "A research brief scopes the work: the question, which sources count"; gemini "a research brief is the scope contract given to the agent"; seed "References: the exact files, documents, data, or examples to rely on, and nothing else" | three briefs for the fields; course convention (partly supported) |
| 4 | mechanism | the same loop, outward | `process` (loop of four, with one station split) | The plan, retrieve, read, cite loop redraws. The retrieve station splits in two: search (titles and snippets come back) and fetch (one full page opens). The fetched page then goes through the same cut, embed and rerank steps as the handbook. The handbook is read first, then the web. | Search; Fetch; Same steps; Internal first | chatgpt "Essentially, it reuses RAG's methods on those newly acquired pages"; claude "'Reusing the same steps' is only partly true: the pipeline is the same, but Anthropic contrasts static one-shot RAG"; gemini "Mechanically, safe web research operates as a two-step retrieval funnel" | three briefs; partly supported |
| 5 | mechanism | collect, check, then read | `process` (3 steps) | Ten search results collect as small cards with titles and dates. Each is checked: a lateral-reading arrow leaves the card to see who publishes it, and the card gains a badge (regulator, vendor docs, content farm). Only badged-authority cards are fetched. A data case follows: an engineer allows only a library's docs and changelog. A number appears: fact-checkers 2.0 out of 2.0, historians 1.2, students 0.4. | Collect; Check who publishes; Fetch the best; Lateral reading | claude "Anthropic's human testers found early agents 'consistently chose SEO-optimized content farms'"; claude "Anthropic advises starting with short, broad queries and then narrowing"; gemini "In Sam Wineburg and Sarah McGrew's Stanford study"; claude "an engineer briefs the agent to find breaking changes" | two briefs (claude, gemini); Wineburg from gemini only |
| 6 | mechanism | the scope, enforced in code | `excerpt` (14 lines) | A panel holds the scoped web-search call. Callouts fade in one group at a time: the scope written into the prompt; `allowed_domains`, which enforces authority; `max_uses`, which caps the calls; `max_content_tokens` and `citations`, which bound and cite each fetched page. A small shield caption covers the folded-in injection point: the agent holds no send tools. | Scope in prompt; Allowed domains; Call cap; Cited fetch | gemini "The minimal Python excerpt below encodes a four-part research brief"; claude "Code excerpt (a scoped web search, OpenAI Responses API)"; gemini "On the security front, OWASP ranks Prompt Injection as LLM01"; claude "Anthropic's web fetch docs warn" | two briefs; contradiction on tool version (side taken: web_search_20260318). MONITOR |
| 7 | click | three fields have a setting; one does not | `comparison` | Two cards face each other. "The tool enforces it" receives three fields: question (the prompt), authority (allowed domains), exclusions (blocked domains). "Our code enforces it" receives one: time window. A date check then runs over each fetched page, and one page from 2023 is dropped with a red stop. | Tool enforces; Code enforces; Time window; Check the date | claude "None of the vendor tool pages retrieved offers a native publication-date filter, so the brief and the checker have to enforce the time window"; gemini "has no structured date-range parameter, so time windows must be enforced via query wording plus verifying page_age" | two briefs; chatgpt contradicts (side taken: no native filter; a query operator is wording, not enforcement). MONITOR |
| 8 | summary, landing (beat) | recap | `summary` (4) | The points build one per line, then all stay lit. The small four-field scope card (the running anchor) sits beside the list. | Read our documents first; Check who publishes before reading; A scope names four fields; Our code checks the dates | scenes 3 to 7 | none |

MONITOR flags:

- Scene 6: Anthropic `web_search_20260318` and `web_fetch_20260318`; the earlier versions are 20250305 and 20250910. Also $10 per 1,000 searches, and Gemini grounding (5,000 free a month, then $14 per 1,000).
- Scene 7: no vendor search tool offers a date-range filter, as of 23 December 2026.

Pronunciations:

- OWASP (OH wasp).
- Wineburg (WINE burg); McGrew (mick GROO).
- SEO: S E O.
- Anthropic (an THROP ik).
- `allowed_domains`: say "allowed domains".

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

No freight, container-rate, supplier or competitor-pricing example appears in this segment, because those are the deferred domains. The words "hands-on" never appear.
