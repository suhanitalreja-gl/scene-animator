# Segment 7: Checking Every Citation

Module: Research and Reporting Agents (Week 2). This file is for this segment's worker alone, and everything the segment needs is in it. The module-level plan is `../segment-plan.md`; do not read it for this segment.

Previous segment: Scoping the Web. It closes on a tip (write the exclusions line first) and hands off: the pages come back with citations attached, and a citation still has to be opened.
Next segment: Writing for One Reader. It opens on six pages of checked findings sent to the Head of People, who has to decide by Friday and finds background on page one.
Refer to other segments by content or title, never by number.

Audience: functional professionals, developers and analysts, technical leads (see the profile). Plain idea first, then mechanism, then cost and who decides.

Running example kept across the module: the HR agent's findings on the new parental-leave minimum, each claim cited to a web page or a handbook section. Introduce it as a case to picture.

## Learning outcomes this segment serves

| LO | After this module, a learner can |
|---|---|
| 5 | Add a checker that opens each cited source and confirms the claim before the report goes out. |

Status: Partly supported in claude's audit (the need and the pointer tools are sourced; no measured checker). Gemini's text supports it (ALCE, FActScore, the four-step pipeline). Chatgpt marks it as its own design requirement. The disposition policy in scene 7 is a course convention: state it as practice, never labelled.

## Topic and coverage

| Topic (inputs' wording) | Subtopics | This segment's scenes |
|---|---|---|
| 7. Citations and claim checking: a checker that opens each source and confirms the claim; what to do with claims it cannot confirm | a checker that opens each source and confirms the claim; what to do with claims it cannot confirm | 3 and 4 (citations and how often they hold), 5 and 6 (the checker), 7 (unconfirmed claims), 8 (why it matters most on fluent answers) |

## Terms this segment defines

pointer, support, claim checker (scene 3, in that order).

## The experience it opens on

Picture an earnings memo that reads cleanly, with a footnote on every sentence. It says gross margin was 64.2%. Someone opens that footnote: the filing says 62.4%, two digits swapped, and nothing in the memo looked wrong.

## The segment

- **LOs:** 5.
- **Topic:** 7, all subtopics.
- **Job:** separate a citation's pointer from its support, show how often cited sentences hold up, build the checker in four steps and in code, decide what happens to claims it cannot confirm and what that costs, then show why fluent answers need it most.
- **Opens on:** the swapped digits behind a clean footnote.
- **Closes on:** a small observation (the checker's log of dropped claims is the most useful page in the report), then the hand-off: the confirmed claims still have to reach someone who will act on them.
- **Folded in:**
  - ALCE (Gao et al., EMNLP 2023) goes into scene 4's narration as one sentence.
  - FActScore (40% of single sentences mixed supported and unsupported facts) goes into scene 5's narration to justify splitting into atomic claims.
  - Claude cannot combine citations with structured outputs: one sentence in scene 6.
- **Running example:** the HR agent's findings in scenes 5 and 7. Scene 1 uses a finance memo; scene 5 adds the SOC 2 data case.

| Scene | Beat | Content signal | Kind | The one visual idea: what moves, what the learner sees | Labels | Narration draws from (brief, first words of passage) | Provenance |
|---|---|---|---|---|---|---|---|
| 1 | experience | swapped digits behind a clean footnote | `cover` | A tidy memo card reads "Gross margin 64.2%" with a footnote marker. The footnote opens like a door onto the filing, which reads "62.4%". The two numbers sit one above the other and the swapped digits glow. | Cited memo; Opened source; 64.2 or 62.4 | gemini "In an illustrative finance workflow, an earnings-memo agent reports Q3 gross margin as 64.2%" | one brief (illustrative) |
| 2 | agenda | segment agenda | `agenda` (5) | Numbered chips appear as each item is spoken; the definitions item shows its terms as pills. | Define pointer, support and claim checker; Measure how often cited sentences hold; Build the checker: split, open, judge, decide; Choose what happens to unconfirmed claims; Price the checker per claim | this plan | none |
| 3 | teaching | terms defined | `definition` (three small terms) | A sentence with a footnote arrow points at a real paragraph; the arrow lands, and that is the **pointer**. The paragraph is then read against the sentence, and a tick appears only if it says the same thing; that is **support**. A small inspector figure that does this for every sentence is labelled **claim checker**. | Pointer; Support; Claim checker | claude "There are two levels. Pointer validity means the citation points at real text"; claude "Anthropic's Citations API guarantees 'valid pointers to the provided documents'"; gemini "A citation and claim checker is an independent post-draft verification stage" | three briefs |
| 4 | mechanism | how often cited sentences hold up | `number` | "51.5%" counts up, labelled "sentences fully supported by their own citations". A second, smaller figure follows on the same scale: "74.5% of citations supported their sentence". The products audited are named in the narration with the date (2023). | 51.5%; 74.5%; Four search engines; 2023 | claude "Liu, Zhang and Liang audited Bing Chat, NeevaAI, perplexity.ai and YouChat"; gemini "In an audit of four generative search engines by Nelson Liu"; claude "ALCE (Gao et al., EMNLP 2023)" | two briefs; contradiction 74.5% or 74% (side taken: 74.5%, the paper). MONITOR |
| 5 | mechanism | the checker in four steps | `process` (4 steps) | One finding from the running example travels a dotted path through four stations, one per line. Split (a compound sentence breaks into two single claims). Open (each cited page loads; one returns "not accessible" and turns grey). Judge (a fresh model sees only the claim and its page, and returns a verdict). Decide (each claim goes to a tray). | Split into claims; Open each source; Fresh judge; Decide | gemini "Mechanically, rigorous verification follows a four-step pipeline"; gemini "In an illustrative data and engineering task, a compliance-review agent summarizes vendor SOC 2 exceptions"; seed "Never let the session that produced the work grade it"; gemini "Sewon Min and colleagues (FActScore" | two briefs; seed for the fresh-session rule |
| 6 | mechanism | the checker in code | `excerpt` (14 lines) | A panel holds `check(claim, url)`. Callouts fade in one group at a time: `requests.get(url)`, which opens the page; the document block with citations on; the prompt that forces SUPPORTED, PARTLY or NOT FOUND; the last check, which returns UNCONFIRMED unless the quoted passage appears word for word in the page. | Open the page; Citations on; Three verdicts; Quote must match | claude "Code excerpt (open the source, ask for a cited verdict, verify the quote locally)"; gemini "The minimal Python excerpt below follows Anthropic's Citations API documentation"; claude "Claude cannot combine citations with structured outputs" | two briefs. MONITOR |
| 7 | decision | what happens to unconfirmed claims, and the cost | `process` (one claim, three exits) | Claims from the running example arrive at a sorter with three trays, filling one per line. Supported with a matching quote passes to the report. Partly supported goes to a person. Not found is dropped or rewritten, and a visible "Unverified" tag shows the alternative for drafts. A small price strip shows routine checks on a cheap tier (10 cents in, 50 cents out per million tokens), with hard cases escalated to a middle tier. | Pass; Person reviews; Drop or rewrite; Unverified tag | claude "A sensible policy: auto-pass SUPPORTED with a verbatim quote, send PARTLY to a human"; gemini "Leads must also specify an explicit disposition policy"; gemini "routed LLM verification (checking routine claims on high-volume tiers" | two briefs; course convention (claude marks it as its own recommendation). MONITOR (prices) |
| 8 | click | the answers that read best had the worst citations | `comparison` | Two cards face each other. "Reads well" has smooth text and a high fluency bar. "Holds up" has a short citation-support bar. As the fluency bar rises on the first card, the support bar on the second falls. The cover's clean memo reappears as a small anchor. A short quote caption follows, with its speaker: researchers at the Tow Center for Digital Journalism: "This unearned confidence presents users with a potentially dangerous illusion of reliability and accuracy." | Reads well; Holds up; Fluent but unsupported | claude "citation quality was inversely correlated with how fluent and useful answers seemed"; gemini "As the Tow Center researchers warned" | claude for the correlation; gemini for the quote. MONITOR on any Tow Center figure; the 60% figure comes from secondary reporting and is not spoken |
| 9 | summary, landing (beat) | recap | `summary` (5) | The points build one per line, then all stay lit. The small footnote arrow (the running anchor) sits beside the list. | A pointer is a long way from support; About half of cited sentences held; Split, open, judge, decide; Unconfirmed claims get a person or the bin; Fluent answers need the check most | scenes 3 to 8 | none |

MONITOR flags:

- Scene 4: Liu, Zhang and Liang (2023), 51.5% and 74.5%, from an audit of named 2023 products.
- Scene 6: the Citations API shape, and that citations cannot be combined with structured outputs.
- Scene 7: tier prices, with Claude Haiku 5.5 or GPT-6 Luna at $0.10/$0.50 and Claude Sonnet 5.6 or GPT-6.2 Sol at $2/$10 per million tokens.
- Scene 8: the Tow Center audit, 6 March 2025. Any incorrect-rate figure comes from secondary reporting.

Pronunciations:

- Liu (lyoo); Zhang (jahng); Liang (lyahng); NeevaAI (NEE vah A I); YouChat (you chat).
- Perplexity (an ordinary word); SOC 2 (sock two).
- Tow Center (TOE center).
- Haiku (HIGH koo); GPT-6 Luna: G P T six Luna.

## Deferred: no scene, no narration

- Hands-on exercises: 1. Policy Q&A Agent over Internal Documents; 2. Market Signal Research Agent.
- Take-home: 1. Supplier Risk Research Agent.
- MLS Case Studies: 1. Competitor Pricing Brief with a Claim Checker.

No planted-citation test appears here; that belongs to Testing the Checker. No competitor-pricing or freight example appears. The words "hands-on" never appear.
