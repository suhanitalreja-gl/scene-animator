# FDE deep-research prompt template

This file is a template. Nobody pastes it by hand. `scripts/research_prompt.py` fills every `{{FIELD}}` below from the unit's `module-inputs.md`, the profile and the research date, refuses to write anything that still has an unfilled field, and writes `research/deep-research-prompt.md` for the unit.

The filled prompt runs unchanged in ChatGPT deep research, Claude Research and Gemini Deep Research. Start a new conversation in each, attach the seed documents the prompt names, and save the outputs as `research-brief-chatgpt.md`, `research-brief-claude.md` and `research-brief-gemini.md` in the unit's `research/` folder.

Fields the script fills:

| Field | Source |
|---|---|
| `{{RESEARCH_DATE}}` | `--date` on the command line. Required for a final run; the system date is used only for a draft and is flagged. |
| `{{PRODUCT_WINDOW_START}}`, `{{EVIDENCE_WINDOW_START}}` | Computed from the date and `research.product_window_months` and `research.evidence_window_months` in the profile. |
| `{{COURSE_AND_STAGE}}` | The sheet's Course and Course name, plus the stage text in `research.stages`. |
| `{{UNIT_LABEL}}`, `{{UNIT_NAME}}` | The unit number or alias, and its name in the sheet. |
| `{{LEARNING_OUTCOMES}}`, `{{TOPICS}}` | The sheet, with every numbered topic and its subtopic bullets. |
| `{{TECH_ECOSYSTEM}}`, `{{HANDS_ON_CONTEXT}}`, `{{MLS_CONTEXT}}` | The sheet's Tools, Hands-on and MLS cells, verbatim. |
| `{{ENTERPRISE_USE_CASE}}` | The MLS case title or `--use-case`. |
| `{{ALREADY_COVERED}}` | The marked summary in `FDE/program-documents/prework-coverage.md`, plus `--covered`. |
| `{{SEED_DOCUMENTS}}` | `--seed` and the profile's `seed_material`. |
| `{{ACADEMIC_CONSTRAINTS}}` | The marked block in `program-context.md`, plus `--constraint`. |
| `{{UNIT_RESEARCH_BRIEF}}` | The unit's `research/research-questions.md` (the block between `questions:start` and `questions:end`, or `--questions FILE`): objectives, learner background, connecting case, research questions per area, examples, platform requirements, misconceptions, limits and exclusions. Required: a week without one cannot be generated. |

<!-- prompt:start -->
GOAL

Produce a research brief that gives a curriculum team the evidence to teach one unit of the AI Forward Deployed Engineer Program: every conceptual topic explained, evidenced and illustrated, every learning outcome supported, and every claim in the unit's own wording checked against sources. Stop when each conceptual topic has at least three retrieved sources, one of them primary, or when you have read 60 sources, whichever comes first, and list what you left unread. When sources disagree, or the evidence contradicts how the unit frames a topic, report what the evidence says and record the conflict in section 9. State only facts you retrieved. A claim you cannot source belongs in section 9, not in the body.

CONTEXT

Research date: {{RESEARCH_DATE}}
Every recency rule below counts back from this date. Use it, not your own sense of today.

Unit under research:
- Course and stage: {{COURSE_AND_STAGE}}
- Unit: {{UNIT_LABEL}}, {{UNIT_NAME}}
- Learning outcomes:
{{LEARNING_OUTCOMES}}
- Topics and subtopics:
{{TOPICS}}
- Technical ecosystem:
{{TECH_ECOSYSTEM}}
- Hands-on context (taught elsewhere in the unit; research only what the concepts need from it):
{{HANDS_ON_CONTEXT}}
- Mentored learning session context:
{{MLS_CONTEXT}}
- Enterprise use case that anchors examples: {{ENTERPRISE_USE_CASE}}
- Already covered earlier in the program (do not re-teach; build on it and say where you assume it):
{{ALREADY_COVERED}}
- Seed documents (attached to this run; the program's own framework, so use its terms and treat its citations as leads to retrieve and confirm at the original source):
{{SEED_DOCUMENTS}}
- Academic constraints:
{{ACADEMIC_CONSTRAINTS}}

Audience: a curriculum team and the automated build step that follows this brief. They turn it into animated lessons narrated by an instructor. The learners are technical, code-writing professionals moving into client-facing AI delivery. They are new to this unit's topics, not to engineering. A wrong product fact or an unsupported statistic reaches every learner. The build step needs material it can lift directly, with a source beside every claim.

Teach concepts so they hold across providers wherever the topic allows, and name the Azure or Microsoft product when the learning outcomes or topics above name it. Keep conceptual, platform-specific, hands-on, mentored-session and learner-build material apart in your sections. Do not recommend a different cloud to replace one the unit names, and do not drop a named product for the sake of neutrality.

References and recency:
- First choice: official documentation, release notes, product pages, pricing and quota pages, system and model cards, standards and regulator texts, peer-reviewed papers and preprints with named authors.
- Second choice: named practitioners writing from direct experience, named researchers, and technical journalists with a record on the subject.
- Excluded: aggregators, SEO content, anonymous forum posts, vendor marketing without deployment evidence, and any market, salary, hiring or job-posting material.
- Changing technical and product facts (features, model names and versions, prices, limits, quotas, regions, service names, deprecations, SDK and API behaviour): use pages published or last updated on or after {{PRODUCT_WINDOW_START}}.
- Industry and adoption evidence (surveys, case studies, incident reports, benchmarks): use items published on or after {{EVIDENCE_WINDOW_START}}. Older items only for a foundational idea no newer source replaces, and then give one line of justification beside the citation.
- Record three dates for every source: published, last updated, accessed. If a page shows no date, search for a dated copy or a changelog. If you still cannot date it, mark it "undated" and use it only for a stable, canonical idea such as a long-standing definition, never for a statistic, and for a product fact only under the live-documentation rule below. Do not guess a date.
- When two sources disagree, prefer the primary and the more recent, say which you preferred and why, and record the disagreement in section 9.
- Official current documentation, such as live product documentation, may have no visible date. It can support a product fact only if you can confirm it is the current version (the live address, the version or SDK selector, a changelog or a "last updated" field elsewhere on the site). Record it as "undated, confirmed current on the access date" and say how you confirmed it. If you cannot confirm, treat the fact as unverified and list it in section 9.
- Older foundational sources (original papers, long-standing standards) are allowed when no newer source replaces them. Give one line of justification beside each.
- Every statistic, survey result or benchmark traces to its original source, not to an article that quotes it. If you cannot reach the original, do not use the number; list it in section 9.
- Separate established methodologies (documented in standards, textbooks or peer-reviewed work) from teaching frameworks (a course's or a vendor's own scheme). Never write that organizations "generally" or "universally" do something unless a named source measured it.
- Do not invent studies, practitioner interviews, benchmarks, quotes or numbers. When the evidence is thin, contradictory or absent, say so plainly.
- When a learning outcome or topic above states a figure, version, service name or claim, test it against sources and record the result in section 8.

UNIT RESEARCH BRIEF

{{UNIT_RESEARCH_BRIEF}}

SUCCESS CRITERIA

1. Every factual claim, number and date carries an inline citation of the form [source: URL, published YYYY-MM-DD, accessed YYYY-MM-DD]; use "undated" where no date exists.
2. Every cited URL appears in the source ledger (section 7) with its published, updated and accessed dates and its source type: official, peer-reviewed, practitioner or other.
3. Every changing technical or product fact cites a source dated inside the product window, and every claim from industry or adoption evidence sits inside the evidence window or carries its justification.
4. Every claim in the unit's learning outcomes and topics appears in the claim verification matrix (section 8), marked Supported, Partly supported or Not supported, with its source.
5. Every conflict between sources, every undated source and how its currency was confirmed, every unread source and every Not supported claim is listed in section 9, with "none" under any heading that has no entries. Every teaching framework is labelled as one, and every worked example is labelled documented or illustrative.
6. Every research question in the unit research brief is answered in the brief or listed as unanswered in section 10. Each conceptual topic has its own numbered section in the order above, each learning outcome is named in at least one section, and nothing outside the unit's scope is taught; adjacent findings go to section 10.
7. Delivery: one markdown document with the ten sections below, in this order, under a heading 1 title and a one-paragraph scope note.

Output structure. Name the file research-brief-chatgpt.md, research-brief-claude.md or research-brief-gemini.md to match the tool you are. Use exactly these sections:

1. Scope and coverage: what the brief covers, the research date, the two windows, and how each learning outcome maps to the sections.
2. Concept map: the concepts of the unit in teaching order, each marked conceptual, platform-specific, hands-on or mentored-session.
3. Topic sections: one per conceptual topic or research area, in the order of the unit research brief where it gives one, else the sheet's. For each: the idea in plain language for a technical newcomer; the mechanism, not only the effect; the evidence with figures and dates; at least one worked example anchored in the enterprise use case above, labelled illustrative unless a named source documents it; where the idea breaks down or is commonly misread; and one short quotable line under fifteen words from a named source.
4. Platform and product facts: current names, versions, limits and behaviours of each product the unit names, each dated inside the product window, with deprecations and renamings called out.
5. Practitioner and industry evidence: dated adoption evidence, incidents and case material, each separated into what is documented and what is a lesson drawn from it.
6. Hands-on and mentored-session notes: only the facts the conceptual sections depend on, and the points where a concept connects to the unit's hands-on or mentored work.
7. Source ledger: one row per source with URL, title, publisher, source type, published date, last updated date, accessed date, and the claims it supports.
8. Claim verification matrix: every claim from the learning outcomes and topics, its status, and its source.
9. Contradictions, undated sources, unread sources and unsupported claims.
10. Evidence gaps and adjacent findings: what you could not establish, and what you found that falls outside the unit's scope.

Before you finish, verify the brief against these seven criteria and fix what fails.
<!-- prompt:end -->
