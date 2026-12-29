# Research brief: Week 1, Prompting, Discovery and Evaluations (Course 1, Goal-oriented Prompting for Agents)

This brief gives the curriculum team the evidence for Week 1 of the AI Forward Deployed Engineer Program on Microsoft Azure. It covers learning outcomes LO1 to LO8 and topics 1.1 to 8.7, plus the Microsoft Foundry facts that the concepts depend on. It was written on the research date of 24 December 2026 and uses only facts recorded in six sets of researcher notes, with an inline citation beside each one. Three headline findings shape how the unit should be taught. First, the evidence supports the LO1 to LO3 concepts, except that sources disagree on whether memory is part of the definition of an agent. It refutes all six common misreadings the spec asks to test: fluent does not mean correct, models do not remember earlier calls, more reasoning is not always better, temperature 0 does not give repeatable output, an agent is not just a smarter chatbot, and a high gold-set score does not make a model safe on all inputs. Second, GCS (Goal, Context, Success), the autonomy spectrum, the prompt-versus-workflow decision framework and the discovery-to-GCS mapping are **the program's own teaching frameworks**. No named source uses them. Their parts match provider guidance, but the claim that goal-style prompting beats instruction-style prompting is only partly supported, because providers also ask for explicit instructions. Third, one product name in the unit needs correcting: "Azure ML Studio" should read **Azure Machine Learning studio**. **Microsoft Foundry** is the current platform name, and "Azure AI Foundry" and "Azure AI Studio" should appear only as former names. Prompt flow retires on 20 April 2027, and several models used in older tutorials are retired or deprecated. The insurer case is illustrative throughout and is never a real client engagement.

## 1. Scope and coverage

**What the brief covers.** It covers every conceptual topic in the unit, 1.1 to 8.7, in the unit's own order (section 3). It also covers the facts about Microsoft Foundry and Azure Machine Learning studio that the concepts need: projects, model deployments, model calls in the SDK, and how token usage is reported (section 4). Separate sections cover dated practitioner and industry evidence (section 5) and the points where concepts meet the hands-on and mentored session (section 6). Python, VS Code, Claude Code and Git/GitHub are named in the unit's ecosystem but were not researched. They are listed as unverified in sections 8 and 9.

**Research date and windows.** The research date is 24 December 2026, and every source was accessed on that date. Some pages came from the fetch tool's stored copies; section 7 gives the copy dates. The two recency windows are:

- **Product-fact window:** changing technical and product facts need a source published or updated on or after **24 June 2026**, or an undated live page confirmed current (section 9 explains how each one was confirmed).
- **Evidence window:** industry and adoption evidence needs a source published on or after **24 December 2025**. Anything older carries a one-line foundational justification beside the citation.

**Pre-work assumed, not re-taught.** Learners already know four things from pre-work. Each one is referred to in a sentence and then extended, in these places:

- The three connected spaces (problem, solution, implementation): extended in 2.5 and 6.1.
- Request versus problem, symptoms versus root causes, and the Five Whys: extended in 7.1, 7.2 and 7.4.
- The five solution options and the independence continuum: extended in 2.5 and 6.1.
- Software testing versus AI evaluation: extended in 8.1.

Pre-work did **not** cover generative AI and agent foundations, Python, Claude Code or the Azure lab setup in any delivered material. So every term in this brief is defined in one sentence at first use.

**How each learning outcome maps to the sections.**

| Learning outcome | Section 3 topics | Also in |
|---|---|---|
| LO1 How LLMs behave | 3.1.1–3.1.6 (topics 1.1–1.6) | 4 (token usage, reasoning parameters, prices), 6, 8 |
| LO2 From LLM to agent | 3.2.1–3.2.5 (topics 2.1–2.5) | 4 (Foundry Agent Service), 8 |
| LO3 The agent loop | 3.3.1–3.3.5 (topics 3.1–3.5) | 4 (tracing), 5 (failure taxonomies), 8 |
| LO4 Why goal-oriented prompting | 3.4.1–3.4.4 (topics 4.1–4.4) | 5, 8 |
| LO5 The GCS pattern | 3.5.1–3.5.5 (topics 5.1–5.5) | 6, 8 |
| LO6 When a prompt is enough | 3.6.1–3.6.4 (topics 6.1–6.4) | 5, 8 |
| LO7 FDE discovery as meta-prompting | 3.7.1–3.7.5 (topics 7.1–7.5) | 5 (regulator context), 6 (mentored session), 8 |
| LO8 Evaluation and hallucinations | 3.8.1–3.8.7 (topics 8.1–8.7) | 4 (Foundry evaluators), 5, 6, 8 |

**Source count and the 60-source stop rule.** The spec says to stop at 60 sources read, or once each conceptual topic has three retrieved sources including one primary. The six research streams each worked to their own cap of about 12 sources, and most went over it. Together their notes record roughly 86 to 90 source reads. After duplicates are removed, the ledger in section 7 has **80 distinct sources**. The program-wide 60-source stop rule was therefore **exceeded**. The rule was applied per stream, not across the whole brief, and this brief reports that openly rather than dropping sources after the fact.

The three-source condition was still not met for some topics:

- 6.2, 6.4, 7.2 and 7.5 have two sources or fewer that address them directly.
- 7.3 and 7.4 have one or none.

Section 10 lists these gaps, and section 9 lists the relevant sources that were found but not read.

**File name.** The spec asks for a file named research-brief-claude.md. This brief is saved at the path the coordinator specified, with a copy under the spec's name in the same folder.

## 2. Concept map

Concepts are listed in teaching order. The type column follows the spec's four labels.

| # | Concept | Type | Builds on |
|---|---|---|---|
| 1 | Next-token prediction; fluency is not the same as truth (1.1) | conceptual | — |
| 2 | Tokens and tokenization (1.2) | conceptual | 1 |
| 3 | Context window, position effects, statelessness (1.3) | conceptual | 2 |
| 4 | Reasoning, non-reasoning and hybrid models; effort settings (1.4) | conceptual (with platform-specific parameter names in section 4) | 2, 3 |
| 5 | Non-determinism, sampling, temperature (1.5) | conceptual | 1 |
| 6 | Token cost and latency; caching; batch (1.6) | conceptual + platform-specific (prices, caching rules) | 2–4 |
| 7 | Limits of a plain LLM (2.1) | conceptual | 1–3 |
| 8 | Agent = model in a loop with tools (memory contested) (2.2) | conceptual | 7 |
| 9 | Tool calls (2.3) | conceptual (Foundry built-in tools are platform-specific) | 8 |
| 10 | Short-term vs long-term memory (2.4) | conceptual | 3, 8 |
| 11 | Autonomy spectrum (2.5) — **program's own teaching framework** | conceptual | 8–10; pre-work independence continuum |
| 12 | Loop anatomy (3.1) | conceptual | 8, 9 |
| 13 | Observations re-entering context (3.2) | conceptual | 3, 12 |
| 14 | Stopping conditions (3.3) | conceptual | 12 |
| 15 | Loop failures (3.4) | conceptual | 12–14 |
| 16 | Reading a trace (3.5) | conceptual + platform-specific (Foundry tracing) | 12–15 |
| 17 | Prompting as first milestone (4.1) | conceptual | 8 |
| 18 | Instruction-style vs goal-style (4.2) | conceptual | 17 |
| 19 | Delegation, not dictation (4.3) | conceptual | 18 |
| 20 | Failure modes of vague prompts (4.4) | conceptual | 18, 15 |
| 21 | GCS: Goal (5.1), Context (5.2), Success (5.3) — **program's own teaching framework** | conceptual | 18–20 |
| 22 | GCS anatomy and before/after rewrite (5.4) | conceptual + hands-on (plain vs GCS prompt on the same Foundry model) | 21 |
| 23 | Iterating on GCS (5.5) | conceptual + hands-on | 22, 29 |
| 24 | Prompt vs GenAI workflow vs agentic workflow decision (6.1) — **program's own teaching framework** | conceptual | 11; pre-work five options |
| 25 | Tasks where a prompt is enough; signals of outgrowing it; over-engineering (6.2–6.4) | conceptual | 24 |
| 26 | FDE mindset (7.1) | conceptual | pre-work FDE definition, request vs problem |
| 27 | Symptoms vs root causes beyond the Five Whys (7.2) | conceptual + mentored-session | pre-work Five Whys |
| 28 | Discovery interview structure (7.3); discovery-to-GCS mapping (7.4) — **program's own teaching frameworks** | conceptual + mentored-session (interview with the COO) | 21, 27 |
| 29 | Discovery as meta-prompting (7.5) | conceptual + mentored-session | 28 |
| 30 | Why evaluation matters (8.1) | conceptual | pre-work testing vs evaluation |
| 31 | Gold test set and atomic facts (8.2) | conceptual + hands-on | 30 |
| 32 | Fact-level precision and recall (8.3) | conceptual + hands-on + mentored-session | 31 |
| 33 | Limits of a gold set (8.4) | conceptual | 31, 32 |
| 34 | Hallucination types (8.5) | conceptual + hands-on (scoring labels) | 1, 30 |
| 35 | Detecting hallucinations outside the gold set (8.6) | conceptual + platform-specific (Foundry evaluators) | 33, 34 |
| 36 | Remediation before sharing (8.7) | conceptual + mentored-session (Discovery Brief) | 35 |
| 37 | Foundry projects, deployments, SDK model calls, token usage reporting | platform-specific + hands-on | 2, 6 |
| 38 | Token tracking per run | hands-on | 6, 37 |

## 3. Topic sections

Each topic below follows the same pattern: the idea, the mechanism, the evidence, a worked example, where the idea breaks down, and a quotable line. Every worked example is labelled **illustrative** unless a named source documents it. The insurer, its figures and its systems are invented for teaching. Sources dated before 24 December 2025 carry a short foundational justification at first use in each topic.

### LO1 — How LLMs behave

#### 3.1.1 (Topic 1.1) What an LLM actually does: next-token prediction

**Idea.** A large language model (LLM) is a neural network trained on very large amounts of text. Given some text, it repeatedly predicts the most plausible next piece of text. It is optimised to produce a plausible continuation, not a verified fact.

**Mechanism.** Models first learn by predicting the next word across huge amounts of text, and no true/false labels are attached to the statements they see. The model sees only fluent examples and has to approximate the overall distribution of text. [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24] (Foundational: this is the most direct mechanistic account in the notes, and no newer source replaces it.)

Some patterns are consistent, such as spelling and matching parentheses, so errors of that kind fade as models get larger. Arbitrary, rarely seen facts cannot be predicted from patterns alone, so they turn into hallucinations. OpenAI's analogy: pet photos labelled "cat" or "dog" can be classified reliably, but labelling the same photos by the pet's birthday always produces errors, because a birthday is essentially random with respect to the image. Later post-training stages are meant to remove these errors but do not fully succeed. [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24]

**Evidence.** Grading on accuracy alone rewards guessing over admitting uncertainty. Guessing a birthday has a 1-in-365 chance of being right, while "I don't know" scores zero for certain. OpenAI reports SimpleQA figures, attributing them to the GPT-5 System Card:

- gpt-5-thinking-mini: abstained 52%, accurate 22%, wrong 26%.
- OpenAI o4-mini: abstained 1%, accurate 24%, wrong 75%.

So two models with similar accuracy can have very different error rates. [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24] These figures are traced only to OpenAI's own summary. The original system card was not read (section 9).

**Worked example (illustrative).** The insurer's COO asks a general chatbot, "What is our average motor-claims cycle time for Q3?" The chatbot has no access to the claims system, so it might answer with a fluent, specific figure such as "11.4 days". That figure is a plausible continuation, not a measurement. The fix belongs outside the model: give it the insurer's data and explicitly allow it to say "I don't have that data."

**Where it breaks down or is misread.**

- *Misreading: "a fluent answer is a correct answer."* The mechanism above refutes this. Fluency comes from the training objective, which does not check truth.
- *Misreading: "hallucinations are inevitable."* OpenAI argues they are not, "because language models can abstain when uncertain". [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24]
- *Limit of the evidence:* this is a vendor research post, and the full arXiv paper (2509.04664) was not read.

**Quotable line.** "Hallucinations are plausible but false statements generated by language models." — OpenAI, *Why language models hallucinate*, 2025.

#### 3.1.2 (Topic 1.2) Tokens and tokenization

**Idea.** A token is the unit of text a model reads and writes. A token is often a piece of a word, not a whole word. Tokenization is the step that splits text into tokens.

**Mechanism.** OpenAI describes tokens as pieces of words. Token boundaries do not always line up with words: a token can include a trailing space or part of a word. The same word ("red") maps to different token IDs depending on its capitalisation and its position in the sentence. [source: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them, published undated, accessed 2026-12-24]

**Evidence.**

- *Rules of thumb for English (OpenAI):* 1 token ≈ 4 characters ≈ ¾ of a word, and 100 tokens ≈ 75 words.
- *Non-English text costs more:* "Cómo estás" is 5 tokens for 10 characters. OpenAI notes that the higher token-to-character ratio can make the API more expensive for languages other than English. [source: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them, published undated, accessed 2026-12-24]
- *Tokenizers change between model generations:* Anthropic states that Claude 4.7 and later models use a newer tokenizer that produces approximately 30% more tokens for the same text, and that the exact increase depends on the content. Claude Sonnet 4.6 and earlier use the previous tokenizer. [source: https://platform.claude.com/docs/en/about-claude/pricing, published undated, accessed 2026-12-24]
- *The API reports the counts:* each response carries a usage object. Azure's example shows 75 input tokens and 1,186 output tokens, of which 1,024 were reasoning tokens, for 1,261 in total. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]

**Worked example (illustrative).** A 3-page English claim notification of about 1,500 words is roughly 2,000 tokens on OpenAI's rule of thumb (1,500 ÷ 0.75). Sent to a Claude 4.7-or-later model, the same text would produce about 30% more tokens, on Anthropic's stated figure. A claim written in Spanish would also cost more per word.

**Where it breaks down or is misread.**

- The ¾-word rule is specific to one tokenizer. It cannot be carried across providers or model generations. Learners should measure counts with the provider's own usage field instead.
- The unit says it will show how "code and numbers" get split, for example whether "2026" is one token. **No source read in this research shows examples of code or number splitting.** Trainers should demonstrate it live with a tokenizer tool rather than state it as fact (section 9).
- The source read does not name the tokenization algorithm (for example BPE) used by any current model.

**Quotable line.** "Tokens can be thought of as pieces of words." — OpenAI Help Center.

#### 3.1.3 (Topic 1.3) The context window, position effects and statelessness

**Idea.** The context window is the maximum number of tokens a single request can use. Everything the model "knows" about the current task has to fit inside it. Between calls the model remembers nothing.

**Mechanism.**

- *Definition and truncation.* OpenAI defines the context window as "the maximum number of tokens that can be used in a single request". Tokens generated beyond the limit may be truncated in API responses. [source: https://developers.openai.com/api/docs/guides/conversation-state, published undated, accessed 2026-12-24]
- *Reasoning tokens take up room.* On reasoning models, the hidden reasoning tokens also occupy the window. Microsoft advises reserving at least 25,000 tokens for reasoning and output while getting a feel for a workload. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]
- *Statelessness.* OpenAI states that "each text generation request is independent and stateless". A multi-turn conversation is built by resending the earlier user and assistant messages. The server-side alternatives are `previous_response_id` and the Conversations API. Even when `previous_response_id` is used, all previous input tokens in the chain are billed again as input. [source: https://developers.openai.com/api/docs/guides/conversation-state, published undated, accessed 2026-12-24]
- *The same holds for thinking.* Anthropic notes that adaptive thinking "starts over for every request". [source: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking, published undated, accessed 2026-12-24]

**Evidence.**

- *Lost in the middle.* Liu et al. found that performance is often highest when the relevant information sits at the beginning or end of the input. It degrades when the information sits in the middle, even for models built for long contexts. [source: https://arxiv.org/abs/2307.03172, published 2023-07-06, accessed 2026-12-24] (Foundational: this is the original position-effect result, peer-reviewed in TACL, and no newer source in the notes replaces it.)
- *Context rot.* Chroma tested 18 models from Anthropic, OpenAI, Google and Qwen, and found that performance degrades as input length grows in all experiments. Specific findings:
  - Needle–question pairs with lower semantic similarity degrade faster as length grows.
  - A single distractor lowers performance, and four distractors compound the drop.
  - Shuffled haystacks beat coherent ones across all 18 models.
  - On LongMemEval (306 prompts), focused prompts of about 300 tokens scored significantly higher than full prompts of about 113,000 tokens.

  [source: https://www.trychroma.com/research/context-rot, published 2025-07-14, accessed 2026-12-24] (Foundational: this is the cross-vendor degradation study the notes could read, and no in-window replacement was found.)
- *Big windows exist, but capacity is not use.* Anthropic states that Claude 4.6 and later models (except Haiku 5.5) include the full 1M-token context window at standard pricing. [source: https://platform.claude.com/docs/en/about-claude/pricing, published undated, accessed 2026-12-24]

**Worked example (illustrative).** A claims handler's assistant is given a 400-page claim file. The exclusion clause that decides the claim is on page 210. The model misses it, a likely lost-in-the-middle and context-rot effect. The next day a follow-up call "forgets" the whole file, because calls are stateless. A better design retrieves only the relevant policy sections for each question, and places the key material first or last.

**Where it breaks down or is misread.**

- *Misreading: "the model remembers earlier calls."* This is false at the API level. Apparent memory is the application resending history, which is billed again, or storing state on the server.
- *Misreading: "a bigger window solves retrieval."* The degradation evidence says otherwise.
- *Limit of the evidence:* Chroma's percentage drops are shown in charts that the fetched text did not describe, so the notes contain no numeric accuracy-drop figures.

**Quotable line.** "each text generation request is independent and stateless" — OpenAI API docs, *Conversation state*.

#### 3.1.4 (Topic 1.4) Reasoning vs non-reasoning vs hybrid models

**Idea.** The three kinds differ in whether the model "thinks" before it answers:

- A *reasoning model* generates hidden reasoning tokens before its visible answer.
- A *non-reasoning model* answers directly.
- A *hybrid model* is one model whose amount of thinking can be set per request, from none to a lot.

**Mechanism.**

- *Azure / OpenAI.* Reasoning tokens never appear in the message content, but they occupy space in the context window and are billed as output tokens. They are reported in `completion_tokens_details.reasoning_tokens` (Chat Completions) or `output_tokens_details.reasoning_tokens` (Responses). The effort setting `reasoning_effort` takes `none`, `low`, `medium`, `high`, `xhigh` or `max`. Microsoft recommends `none` for latency-critical work such as classification, and `high` for hard reasoning where quality matters more than latency. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]
- *Anthropic adaptive thinking.* The model decides for each request whether to think and for how long, with no token budget set. In Anthropic's examples, a capital-city question used 0–6 thinking tokens and a two-option pricing problem used 90–163. Anthropic adds that "No level guarantees a thinking block". [source: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking, published undated, accessed 2026-12-24]
- *Anthropic's older approach.* The previous `budget_tokens` extended-thinking setting is deprecated. Claude 4.7 and later reject it with a 400 error. Where it is still used, the budget is "a target and not a cap". [source: https://platform.claude.com/docs/en/build-with-claude/extended-thinking, published undated, accessed 2026-12-24]
- *Open-weight models.* Qwen3 combines thinking and non-thinking modes in one model and adds a thinking-budget mechanism that trades latency against performance. [source: https://arxiv.org/abs/2505.09388, published 2025-05-14, accessed 2026-12-24] (Foundational: canonical public description of open-weight hybrid modes.)

**Evidence.**

- *Overthinking.* Chen et al. document overthinking in o1-like models: excess compute spent on simple problems for minimal benefit. [source: https://arxiv.org/abs/2412.21187, published 2024-12-30, accessed 2026-12-24] (Foundational: first comprehensive overthinking study.)
- *Longer reasoning can hurt.* Gema et al. show that longer reasoning can *lower* accuracy on some task families: counting with distractors, regression with spurious features, and deduction with constraint tracking. They identify five failure modes, including Claude models becoming more distracted by irrelevant information and o-series models overfitting to the way a problem is framed. [source: https://arxiv.org/abs/2507.14417, published 2025-07-19, accessed 2026-12-24] (Foundational: the inverse-scaling result. Version 2 is dated 2025-12-15, just before the window.)
- *Microsoft's own advice.* Microsoft says to treat `reasoning_effort` as a tuning knob rather than the first thing to reach for when quality drops. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]

**Worked example (illustrative).** First-notice-of-loss (FNOL) triage sorts a new claim into motor, property or liability and decides whether it is urgent. That task is simple and latency matters, so it suits `reasoning_effort: none` or `low`. Assessing a complex commercial property claim against overlapping policy endorsements may justify `high`. Running everything at `high` would raise cost and worsen the COO's "too slow" complaint.

**Where it breaks down or is misread.**

- *Misreading: "more reasoning always improves the answer."* Refuted by the sources above. There is a nuance on the other side: Anthropic warns that "Asking for less thinking can lower quality on tasks that need it". [source: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking, published undated, accessed 2026-12-24] The right setting depends on the task and should be evaluated, not assumed.
- *Unsourced:* how ChatGPT's router picks between fast and thinking models (section 9).

**Quotable line.** "Asking for less thinking can lower quality on tasks that need it." — Anthropic, *Adaptive thinking* docs.

#### 3.1.5 (Topic 1.5) Non-determinism: temperature and sampling

**Idea.** An LLM outputs a probability distribution over possible next tokens, and a sampling step picks one. So the same prompt can give different outputs. *Temperature* and *top-p* are the sampling settings that control how adventurous that pick is. This one-sentence definition is standard background, but no source read here defines it formally (section 9).

**Mechanism.** In theory, greedy sampling at temperature 0 is deterministic. In practice, LLM APIs and inference engines such as vLLM and SGLang still give varying outputs. Thinking Machines Lab traced the main cause to a **lack of batch invariance**: core kernels (RMSNorm, matrix multiplication, attention) change the order of their numeric reductions depending on batch size. Batch size depends on server load, which varies unpredictably. [source: https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/, published 2025-09-10, accessed 2026-12-24] (Foundational: the mechanistic explanation; no newer replacement was found.)

**Evidence.**

- *The experiment.* Qwen3-235B-A22B-Instruct-2507 was run at temperature 0 on the prompt "Tell me about Richard Feynman", 1,000 times. It produced **80 unique completions**. All 1,000 matched for the first 102 tokens. At token 103, 992 said "Queens, New York" and 8 said "New York City". With batch-invariant kernels, all 1,000 completions were identical.
- *The cost of determinism.* On Qwen-3-8B with 1,000 sequences, the default vLLM run took 26 s, an unoptimised deterministic run took 55 s, and a deterministic run with an improved attention kernel took 42 s. [source: https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/, published 2025-09-10, accessed 2026-12-24]
- *Many reasoning models don't accept temperature at all.* Microsoft states that reasoning models other than GPT-6 Astra do not support `temperature`, `top_p` or `logprobs`, among other parameters. The same page's feature table marks these as supported for the GPT-6 models, which is an internal conflict recorded in section 9. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]
- *Thinking depth varies too.* Anthropic notes that thinking per request tends to drop as a conversation grows. [source: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking, published undated, accessed 2026-12-24]

**Worked example (illustrative).** A claims-summary prompt is tested once and passes. In use, the same claim gets slightly different summaries on different days, and one of them occasionally omits the injury flag. A better test runs each gold claim several times and reports how often a critical field goes missing. The number of runs is a trainer's choice; no source gives one.

**Where it breaks down or is misread.**

- *Misreading: "temperature 0 makes output fully repeatable."* Refuted by the 80-of-1,000 result. Also, on many reasoning models temperature cannot be set at all.
- *Unverified:* the claim that the `seed` parameter is "best effort", and whether `seed` is still offered on current Azure models. The Microsoft page on reproducible output failed to load (section 9).

**Quotable line.** "We reject this defeatism." — Horace He, Thinking Machines Lab, 2025, on accepting non-determinism as inevitable.

#### 3.1.6 (Topic 1.6) Token cost and latency

**Idea.**

- *Cost:* roughly input tokens × input price plus output tokens × output price.
- *Latency* (how long a response takes) has two parts: time to the first token, and time to generate the rest.

**Mechanism.**

- *Reasoning tokens are billed as output.* [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]
- *Resent history is billed again as input.* [source: https://developers.openai.com/api/docs/guides/conversation-state, published undated, accessed 2026-12-24]
- *Time to first token (TTFT)* measures how long a request takes to start returning content. A long prompt can delay the first token, especially when much of the input is new.
- *OpenAI's seven latency principles:* process tokens faster, generate fewer tokens, use fewer input tokens, make fewer requests, parallelize, make your users wait less, and don't default to an LLM. [source: https://developers.openai.com/api/docs/guides/latency-optimization, published undated, accessed 2026-12-24]

**Evidence (prices are changing product facts; see section 4 for currency).** OpenAI list prices per 1M tokens, standard / long context:

| Model | Input | Cached input | Output |
|---|---|---|---|
| gpt-6.3-astra | $8.00 / $16.00 | $0.40 / $0.80 | $40.00 / $60.00 |
| gpt-6.2-sol | $2.00 / $4.00 | $0.10 / $0.20 | $10.00 / $15.00 |
| gpt-6.1-terra | $1.00 / $2.00 | $0.05 / $0.10 | $5.00 / $7.50 |
| gpt-6-luna | $0.10 / $0.20 | $0.01 / $0.02 | $0.50 / $0.75 |

Other OpenAI terms: above 272,000 input tokens, the long rates apply to all input and output tokens in that request. Batch is about 50% of standard. Regional processing adds 10% for models released on or after 5 March 2026. [source: https://developers.openai.com/api/docs/pricing, published undated, accessed 2026-12-24]

Anthropic list prices per 1M tokens, input / output:

- Claude Fable 5.2: $8 / $40.
- Opus 5.6: $4 / $20.
- Sonnet 5.6: $2 / $10.
- Haiku 5.5: $0.10 / $0.50 up to 100,000-token prompts, and $0.50 / $2.50 above that.

Other Anthropic terms: cache reads cost 0.025× to 0.1× the base input price, and batch is 50% off. [source: https://platform.claude.com/docs/en/about-claude/pricing, published undated, accessed 2026-12-24]

Azure prices could not be read, because the price cells rendered as "$-" placeholders. The Azure page does state that Batch "returns completions within 24 hours for a 50% discount on Global Standard Pricing". [source: https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/, published undated, accessed 2026-12-24]

Azure prompt caching works as follows. [source: https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/prompt-caching, published 2026-09-09, accessed 2026-12-24]

- It needs at least 1,024 tokens, and the first 1,024 must be identical. A single character difference there means a cache miss.
- Hits are reported as `cached_tokens`.
- In-memory caches usually clear after 5–10 minutes of inactivity.
- Caching reduces latency and cost for longer prompts and has no effect on the output content.

At `high` effort and above, Claude is more likely to use all of `max_tokens`. [source: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking, published undated, accessed 2026-12-24]

**Worked example (illustrative; arithmetic uses OpenAI list prices only, because Azure prices were unavailable).** The insurer processes 10,000 claims a day on gpt-6.2-sol. Each claim uses 8,000 input tokens, of which 6,000 are a cached policy prefix. Each produces 500 visible output tokens and 2,000 reasoning tokens.

| Cost line | Calculation | Per claim |
|---|---|---|
| Uncached input | 2,000 × $2/M | $0.0040 |
| Cached input | 6,000 × $0.10/M | $0.0006 |
| Output (visible + reasoning) | 2,500 × $10/M | $0.0250 |
| **Total** | | **≈ $0.0296** |

That is about **$296 a day**, and about 84% of it is output, mostly reasoning. Lowering effort for routine claims cuts both cost and end-to-end latency.

**Where it breaks down or is misread.** Some commonly repeated latency rules were **not found** on OpenAI's current latency page, for example "halving output tokens halves latency". Do not teach them (section 9). Long-context pricing also differs by provider: OpenAI charges the long rate for the whole request above 272,000 input tokens, while Anthropic charges flat rates up to 1M tokens, except for Haiku 5.5 above 100,000.

**Quotable line.** "they occupy space in the context window and are billed as output tokens" — Microsoft Learn, *Azure OpenAI reasoning models*, 2026, on reasoning tokens.

### LO2 — From LLM to agent

#### 3.2.1 (Topic 2.1) What a plain LLM can't do

**Idea.** A bare model call turns text into text and nothing more. It has four limits:

- **No live data.** Its knowledge stops at a fixed cutoff.
- **No actions.** It cannot act on anything unless an application runs a tool for it.
- **No persistence.** It remembers nothing between calls.
- **A fixed knowledge cutoff.** Anything that happened after the cutoff is unknown to it.

**Mechanism.**

- *Cutoffs are published.* Anthropic publishes a "reliable knowledge cutoff" for each model: October 2026 for Claude Opus 5.6 and Sonnet 5.6, and June 2026 for Claude Fable 5.2 and Haiku 5.5. [source: https://platform.claude.com/docs/en/about-claude/models/overview, published undated, accessed 2026-12-24]
- *No actions without tools.* "Without tools, Claude can only respond with text." [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]
- *The application executes, not the model.* Even with tools, the application runs the code: OpenAI's flow says to "Execute code on the application side with input from the tool call". [source: https://developers.openai.com/api/docs/guides/function-calling, published undated, accessed 2026-12-24]
- *Persistence is the application's job.* In Anthropic's tool example, the follow-up request resends the whole message list. [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview, published undated, accessed 2026-12-24]
- *In Foundry, the runtime holds state.* The Agent Runtime "Manages conversations, tool calls, and agent lifecycle". [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]

**Evidence.** The facts above are documented behaviours, not measurements. Knowledge-cutoff evidence comes from Anthropic's table only. The Azure model cards were not read (section 10).

**Worked example (illustrative).** The COO asks a plain LLM, "How slow are our claims?" The model cannot see:

- the claims system;
- the latest annual report;
- complaint data newer than its cutoff.

Any figure it gives would come from generic training text.

**Where it breaks down or is misread.** Chat products feel like they have live data and memory. That comes from the application around the model, which is exactly what LO2 goes on to name as tools and memory.

**Quotable line.** "Without tools, Claude can only respond with text." — Anthropic, Claude Agent SDK docs.

#### 3.2.2 (Topic 2.2) The agent definition: a model in a loop, with tools and memory

**Idea.** An *agent* is a model that runs in a loop. It chooses and calls tools, reads their results, and stops when a goal or a limit is reached.

**Mechanism and evidence.** Current definitions agree on four parts: model, tools, loop, and goal or stopping condition.

- *Simon Willison:* "An LLM agent runs tools in a loop to achieve a goal". He notes that "these are not infinite loops—there is a stopping condition". [source: https://simonwillison.net/2025/Sep/18/agents/, published 2025-09-18, accessed 2026-12-24] (Foundational: widely cited practitioner synthesis of the definition.)
- *Anthropic, workflows vs agents.* Anthropic separates workflows, "systems where LLMs and tools are orchestrated through predefined code paths", from agents, in which "LLMs dynamically direct their own processes and tool usage". Its basic building block is "an LLM enhanced with augmentations such as retrieval, tools, and memory". [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24] (Foundational: canonical vendor distinction between workflow and agent.)
- *Anthropic, later restatement:* "LLMs autonomously using tools in a loop". [source: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, published 2025-09-29, accessed 2026-12-24]
- *Hugging Face smolagents:* agents are "programs where LLM outputs control the workflow", and agency sits on "a continuous spectrum". [source: https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents, published undated, accessed 2026-12-24]
- *Claude Agent SDK:* Claude "calls tools to take action, receives the results, and repeats until the task is complete". [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]

**Memory is contested.**

- *Willison* treats the conversation as built-in short-term memory and long-term memory as an optional extra tool. [source: https://simonwillison.net/2025/Sep/18/agents/, published 2025-09-18, accessed 2026-12-24]
- *Microsoft Foundry* lists memory as a built-in *tool* ("web search, file search, code interpreter, and memory"), not as a core part of the definition. [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]
- *Anthropic's* augmented-LLM framing does include memory.

So the unit's wording, "a model in a loop with tools and memory", is **partly supported**. Present memory as a common component whose status as essential is debated.

**Worked example (illustrative).** An insurer research agent is given a goal: "summarise the evidence on claims speed for the COO." It loops:

1. It searches the annual report.
2. It queries complaint counts.
3. It computes the share of complaints that are about delay.
4. It stops when it can write a memo with citations.

**Where it breaks down or is misread.**

- *Misreading: "an agent is simply a smarter chatbot."* This is false. The defining feature is a loop, controlled by the model, that takes actions and reads back the results. Answer quality is not the defining feature. A weaker model in a loop is still an agent, and a stronger model without a loop is not one.
- *Do not quote the brief's Anthropic wording* "LLMs using tools based on environmental feedback in a loop". It was not found in the fetched page (section 9).

**Quotable line.** "An LLM agent runs tools in a loop to achieve a goal." — Simon Willison, 2025.

#### 3.2.3 (Topic 2.3) Tools: what a tool call is and how the model chooses one

**Idea.** A *tool* is a function the developer describes to the model. A *tool call* is the model's structured request to run that function with particular arguments. The application, or the provider for hosted tools, runs it and returns the result.

**Mechanism.** OpenAI's five-step flow is:

1. Request the model with the tools it could call.
2. Receive a tool call.
3. Execute code on the application side.
4. Send the tool output back in a second request.
5. Receive a final response, or more tool calls.

Each function definition has a `type`, a `name`, a `description`, `parameters` given as a JSON schema, and `strict`. [source: https://developers.openai.com/api/docs/guides/function-calling, published undated, accessed 2026-12-24]

Anthropic gives more detail on how the choice is made and returned. [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview, published undated, accessed 2026-12-24]

- *How Claude chooses.* Claude calls a tool "when the request maps to that tool's described capability and the answer isn't already in context".
- *Client tools.* A client tool call returns `stop_reason: "tool_use"`, and your code sends back a `tool_result`.
- *Server tools.* `web_search`, `web_fetch` and `code_execution` run on Anthropic's own infrastructure.
- *`tool_choice`.* The default is `auto`, which lets Claude decide each turn. The other options are `any`, `tool` and `none`.

**Evidence of tool families.**

- *Claude Agent SDK:* file operations, search, command execution, web access, sub-agents, and external APIs through MCP servers. [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]
- *Foundry built-in tools:* "web search, file search, code interpreter, and memory". [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]
- *Unknown tool names.* In the OpenAI Agents SDK, an unknown tool name raises `ModelBehaviorError` by default. It can instead be returned to the model as an error. [source: https://openai.github.io/openai-agents-python/running_agents/, published undated, accessed 2026-12-24]

**Worked example (illustrative).** The insurer agent has three tools: `search_documents(query)`, `query_complaints(date_range, category)` and `run_python(code)`. Each tool's description tells the model when it is the right choice. For example: "returns monthly complaint counts by category from the complaints data mart".

**Where it breaks down or is misread.**

- *Misreading: "the model runs the tool."* It does not. The model proposes and the application executes, and that gap is where permissions and approvals plug in.
- *Unverified:* the values of OpenAI's `tool_choice` (the page was truncated; section 9).

**Quotable line.** "Execute code on the application side with input from the tool call." — OpenAI, function-calling guide.

#### 3.2.4 (Topic 2.4) Memory: short-term vs long-term

**Idea.** An agent's memory comes in two kinds:

- *Short-term memory* is what is in the context window right now.
- *Long-term memory* is anything stored outside the window, such as files, notes, stores or sessions, that a tool or retrieval step can bring back.

**Mechanism.**

- *Short-term memory accumulates.* In the Claude Agent SDK, the context "does not reset between turns within a session". The system prompt, tool definitions, history, tool inputs and tool outputs all accumulate.
- *Compaction loses detail.* Near the limit, compaction summarises older history, and "specific instructions from early in the conversation may not be preserved".
- *Durable rules live in files.* Rules that must persist belong in a file that is re-injected on every request. [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]

**Evidence.** Anthropic says that as context grows, the model's ability to recall information from it decreases, and describes LLMs as having an "attention budget". It lists four remedies:

- compaction;
- structured note-taking, persisted outside the window;
- "just in time" retrieval through lightweight identifiers such as file paths and links;
- sub-agents that start with clean context windows.

[source: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, published 2025-09-29, accessed 2026-12-24] (Foundational: principal vendor account of context engineering.)

Foundry offers memory as a built-in tool and session-level state for hosted agents. Teams can also bring their own Azure Cosmos DB for conversation state. [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]

**Worked example (illustrative).** For the insurer agent:

- *Short-term memory* is this session's tool results, such as complaint counts and the extracts it has read.
- *Long-term memory* is a `findings.md` notes file, or a searchable index of past complaint narratives that the agent queries when it needs them.

**Where it breaks down or is misread.**

- *Misreading: "memory means a vector database."* Retrieval is one way to implement long-term memory, not the definition of it.
- *Unverified:* the CoALA memory taxonomy (working, episodic, semantic, procedural) was not read (section 9).

**Quotable line.** "a fundamental form of memory baked in" — Simon Willison, 2025, on the agent loop's conversation history.

#### 3.2.5 (Topic 2.5) The autonomy spectrum — the program's own teaching framework

**Idea.** The unit's four-step spectrum runs: agentic chat assistant → GenAI workflow → agentic workflow → autonomous agent. It is **the program's own teaching framework**. No named source uses these four labels. It extends the pre-work's independence continuum and its five options (rule or lookup, classic model, one model call, fixed workflow, agent) by placing chat-based use at one end.

**Mechanism and evidence: comparable spectra cut on different axes.**

- *Anthropic* draws a top-level line between workflows (predefined code paths) and agents (the model directs the process). [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]
- *smolagents* grades agency by how much of the program flow the LLM's output controls. The levels run from a simple processor, through a router, a tool call and a multi-step agent, to multi-agent systems. [source: https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents, published undated, accessed 2026-12-24]
- *Feng, McDonald and Zhang* define five levels by the user's role: operator, collaborator, consultant, approver and observer. They argue that "an agent's level of autonomy can be treated as a deliberate design decision", separate from capability. [source: https://arxiv.org/abs/2506.12469, published 2025-06-14, accessed 2026-12-24] (Foundational: the only named academic autonomy-level scheme in the notes.)

**Worked example (illustrative).** The insurer case can be placed at each step of the spectrum:

| Step | Insurer example |
|---|---|
| Agentic chat assistant | Answers ad-hoc questions about the annual report. |
| GenAI workflow | Summarises each new complaint in fixed code. |
| Agentic workflow | A triage step loops over tools within a fixed pipeline. |
| Autonomous agent | Monitors the data and drafts the COO's weekly brief, with human approval before it is sent. |

The rough match to the published schemes is the researchers' own inference:

- the chat assistant is close to smolagents' router or tool-call levels, with the user as operator;
- the autonomous agent is close to Anthropic's "agent", with the user as approver.

**Where it breaks down or is misread.** The program's scheme mixes interaction mode (chat) with control structure (workflow vs agent), while Feng et al. and smolagents keep those separate. Do not present the four labels as an industry standard.

**Quotable line.** "'agency' evolves on a continuous spectrum" — Hugging Face smolagents docs.

### LO3 — The agent loop

#### 3.3.1 (Topic 3.1) The loop's anatomy

**Idea.** Each pass through the loop has five moves:

1. **Reason:** call the model with the current context.
2. **Act:** the model emits a tool call.
3. **Observe:** the tool result is appended to the context.
4. **Decide:** the next model call chooses between more tools and a final answer.
5. **Stop:** when the model replies with no tool call, or when a limit is hit.

**Mechanism.**

- *OpenAI Agents SDK.* The runner calls the LLM. If the output is final, it ends. If the output is tool calls, "the tools run, their results are appended, and the loop re-runs". Output counts as final when it has the desired type and contains no tool calls. [source: https://openai.github.io/openai-agents-python/running_agents/, published undated, accessed 2026-12-24]
- *Claude Agent SDK.* The steps are: receive prompt, evaluate, execute tools, and repeat "until it produces a response with no tool calls". [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]

**Evidence.**

- Anthropic says agents need "ground truth" from the environment at each step, such as tool results or code execution, to assess their progress. [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]
- Foundry's Agent Runtime manages conversations and tool calls. Hosted agents can be built with Agent Framework, LangGraph, the OpenAI Agents SDK, the Claude Agent SDK or custom code. [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]
- ReAct (Yao et al.) is the foundational name for interleaving reasoning and acting, but it was not read (section 9).

**Worked example (illustrative trace).** Goal: "Summarise evidence on claims speed for the COO."

| Turn | Action | Result |
|---|---|---|
| 1 | `search_documents("annual report claims settlement time")` | Finds the KPI section. |
| 2 | `query_complaints(category="delay", period="last 12m")` | Counts by product. |
| 3 | `run_python(...)` | Share of delay complaints by product. |
| 4 | Notices motor dominates; queries motor sub-categories. | Sub-category counts. |
| 5 | No tool call. | Final memo. |

**Where it breaks down or is misread.** "Reason" does not mean the model visibly writes out its thinking. On a non-reasoning model, reasoning is simply the model call that produces the next tool choice.

**Quotable line.** "A turn is one pass through the loop." — Anthropic, Claude Agent SDK docs.

#### 3.3.2 (Topic 3.2) Reading tool results: how observations steer the next step

**Idea.** A tool's result is added to the conversation as a new message. The next model call is conditioned on it, so what the tool returns shapes what the agent does next.

**Mechanism.**

- *Anthropic API.* The `tool_result` is appended in a user-role message after the assistant's `tool_use`. [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview, published undated, accessed 2026-12-24]
- *Claude Agent SDK.* The SDK emits a message after each tool runs. When a tool is denied, "Claude receives a rejection message as the tool result and typically attempts a different approach". [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]
- *OpenAI Agents SDK.* An unknown-tool error can be turned into an observation and the run continued. [source: https://openai.github.io/openai-agents-python/running_agents/, published undated, accessed 2026-12-24]

**Evidence.** The SDK's documented walkthrough, "Fix the failing tests in auth.ts", shows each observation deciding the next action:

1. Turn 1 runs the tests and sees three failures.
2. Turn 2 reads the source and test files.
3. Turn 3 edits the code and re-runs the tests, which pass.
4. A final text-only turn reports the result.

The same doc warns that "Reading a big file or running a command with verbose output can use thousands of tokens in a single turn". [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]

**Worked example (illustrative).** `query_complaints` returns the error "period too broad: max 12 months". The agent reads the error and retries with a 12-month window. A tool that instead returned 40,000 raw rows would bloat the context. A concise, structured, explicit tool output steers the agent better.

**Where it breaks down or is misread.** Learners tend to assume only successful results matter. In fact errors and denials steer the agent too, so the wording of tool errors is a design decision.

**Quotable line.** "Each set of tool results feeds back to Claude for the next decision." — Anthropic, Claude Agent SDK docs.

#### 3.3.3 (Topic 3.3) Stopping conditions

**Idea.** A loop ends in one of four ways:

1. **Goal met:** a final answer with no tool calls.
2. **Limit reached:** a turn limit or budget limit.
3. **Error.**
4. **Human input needed:** a pause or cancellation.

**Mechanism and evidence.**

- *OpenAI Agents SDK.* If another turn would exceed `max_turns`, the runner raises `MaxTurnsExceeded`. Setting `max_turns=None` disables the limit, and the fetched page states no numeric default. A tool that needs approval makes the run pause. [source: https://openai.github.io/openai-agents-python/running_agents/, published undated, accessed 2026-12-24]
- *Claude Agent SDK.* Both `max_turns` and `max_budget_usd` default to "No limit". The possible result types are `success`, `error_max_turns`, `error_max_budget_usd` and `error_during_execution`. The SDK advises that "Setting a budget is a good default for production agents", and hooks can block calls or fire when the agent stops. [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]
- *Anthropic, Building effective agents.* Agents "can pause for human feedback at checkpoints or when they hit blockers", and a maximum-iterations stopping condition is common. [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]

**Worked example (illustrative).** The insurer research agent runs with:

- a limit of 15 turns;
- a budget cap;
- a required human approval before any write to the claims system;
- an explicit "stop and list what's missing" rule if a data field is absent.

**Where it breaks down or is misread.** Do not quote a default of 10 for OpenAI's `max_turns`. The current page does not state one (section 9). The Claude SDK's default is explicitly unlimited, so a loop with no limit set can run for a long time.

**Quotable line.** "Setting a budget is a good default for production agents." — Anthropic, Claude Agent SDK docs.

#### 3.3.4 (Topic 3.4) How loops fail

**Idea.** Loops fail in recognisable ways:

- repeating steps;
- not knowing when to stop;
- stopping too early;
- drifting off the goal;
- losing history;
- drowning in their own context.

**Mechanism and evidence.**

- *MAST taxonomy.* MAST (Cemri et al.) annotated more than 1,600 traces across 7 multi-agent frameworks. It defines 14 failure modes in 3 categories. [source: https://arxiv.org/abs/2503.13657, published 2025-03-17, accessed 2026-12-24] Prevalences include:
  - step repetition 15.7%;
  - reasoning-action mismatch 13.2%;
  - unaware of termination conditions 12.4%;
  - disobeying the task specification 11.8%;
  - incorrect verification 9.1%;
  - no or incomplete verification 8.2%;
  - task derailment 7.4%;
  - premature termination 6.2%;
  - loss of conversation history 2.8%.

  [source: https://arxiv.org/html/2503.13657v3, published 2025-10-26, accessed 2026-12-24] (Foundational: first named empirical taxonomy of these failures. No in-window replacement or incident report was found.)
- *Goal drift.* Arike et al. define goal drift as "an agent's tendency to deviate from its original objective over time". All evaluated models showed some drift. The best, a scaffolded Claude 3.5 Sonnet, kept nearly perfect goal adherence for more than 100,000 tokens, and drift correlated with increasing pattern-matching as context grew. [source: https://arxiv.org/abs/2505.02709, published 2025-05-05, accessed 2026-12-24] (Foundational: only goal-drift measurement in the notes.)
- *Context bloat and runaway loops.* Large tool outputs and compaction cause bloat and loss of early instructions, and without limits a loop "can run long on open-ended prompts". [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]
- *Compounding errors.* Anthropic names "the potential for compounding errors" as a cost of agent autonomy. No figure is given. [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]

**Worked example (illustrative).** Two failures in the insurer agent, and their fixes:

| Failure | What happens | Mitigation |
|---|---|---|
| Step repetition | The agent keeps re-querying the same complaint table. | Turn or budget limits. |
| Task derailment, goal drift | The agent wanders into general customer-satisfaction analysis. | Restate the goal in a re-injected instruction file; compact the context. |

**Where it breaks down or is misread.** MAST studies *multi-agent* systems, so carrying its figures over to single agents is an inference. "Compounding errors" has no measured figure in the notes, so teach it as a concept only.

**Quotable line.** "an agent's tendency to deviate from its original objective over time" — Arike et al., 2025.

#### 3.3.5 (Topic 3.5) Walking through a live trace

**Idea.** A *trace* is the step-by-step record of an agent run. It shows each model call, each tool call and each result. Reading one is how you learn the loop.

**Mechanism and evidence.**

- *SWE-agent trajectories.* SWE-agent stores each run as a `.traj` JSON file. Each step records:
  - the model's response;
  - the parsed thought and action;
  - the observation;
  - the environment state;
  - the exact query sent at that step.

  The docs link an inspector and a GitHub `trajectories/` folder. SWE-agent is now maintenance-only, and mini-swe-agent is recommended instead. [source: https://swe-agent.com/latest/usage/trajectories/, published undated, accessed 2026-12-24]
- *The Claude SDK walkthrough.* The four-turn auth.ts walkthrough is official and readable, but it is a documentation illustration, not a captured log. [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, published undated, accessed 2026-12-24]
- *Foundry tracing.* Foundry lets developers "Inspect every model call, tool invocation, and decision with agent tracing". [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]

**Worked example (illustrative).** Teach the trace in three steps:

1. Read the SDK walkthrough to learn the concept.
2. Open one SWE-agent `.traj` file in the inspector to see real data.
3. Have learners produce a Foundry trace of their own insurer research agent.

**Where it breaks down or is misread.** **No specific real trajectory file was opened**, so the brief cannot cite a particular public transcript or its step count (section 10). Do not present the SDK walkthrough as a captured log.

**Quotable line.** "That was four turns: three with tool calls, one final text-only response." — Anthropic, Claude Agent SDK docs.

### LO4 — Why goal-oriented prompting is the preferred mode for agents

#### 3.4.1 (Topic 4.1) Prompting as the first milestone

**Idea.** A *prompt* is the instruction and material you send to a model. With an agentic LLM, a well-briefed prompt alone can produce useful output before anything else is built.

**Mechanism and evidence.** The evidence for this is indirect.

- **Practitioner experience.** Ben Hylak describes o1 as a "report generator". Given enough context and a clear statement of what is wanted, it often gets the answer in one shot. Chat models, by contrast, draw context out over several turns. [source: https://www.latent.space/p/o1-skill-issue, published 2025-01-11, accessed 2026-12-24] (Foundational: the best-known named practitioner account of brief-style prompting.)
- **Interaction recovers lost performance.** In Ambig-SWE, letting the agent interact with the user improved results by up to 74% over non-interactive settings. Claude Sonnet 4 recovered 89% of its fully-specified performance. [source: https://arxiv.org/html/2502.13069v3, published 2026-02-21, accessed 2026-12-24]
- **Vendor capability claims.** Anthropic's current docs say its latest models handle "long-horizon reasoning tasks with strong state tracking". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]

**Worked example (illustrative).** On day one, the FDE sends a Foundry model the insurer's annual report and complaint summaries, with a clear brief. The first useful deliverable is a fact sheet of claims KPIs and complaint trends, and it arrives before any workflow is designed.

**Where it breaks down or is misread.** No dated study measures how quickly direct prompting produces useful output in enterprise settings, and no adoption statistic was found. Do not state a number. "First milestone" is the unit's framing. The sources support it only in the sense that output quality depends on the brief before tools are added.

**Quotable line.** o1 as "a 'report generator'" — Ben Hylak, *Latent Space*, 2025.

#### 3.4.2 (Topic 4.2) Instruction-style vs goal-style prompting

**Idea.**

- *Instruction-style prompting* scripts each step.
- *Goal-style prompting* states the outcome and lets the agent plan the steps.

**Mechanism and evidence.** The evidence is **mixed**, and it should be taught as a tension.

*Evidence that leans towards goals:*

- **OpenAI, reasoning models.** OpenAI advises keeping prompts simple and direct, avoiding "think step by step", and being specific about the end goal with clear success criteria. [source: https://developers.openai.com/api/docs/guides/reasoning-best-practices, published undated, accessed 2026-12-24]
- **Microsoft.** Microsoft says its classic techniques "aren't recommended for reasoning models like gpt-5 and o-series models". [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering, published 2026-05-13, accessed 2026-12-24]
- **Google.** Google advises: "State your goal clearly and concisely." [source: https://ai.google.dev/gemini-api/docs/prompting-strategies, published undated, accessed 2026-12-24]
- **Hylak.** Hylak tells the model the "what", not the "how". [source: https://www.latent.space/p/o1-skill-issue, published 2025-01-11, accessed 2026-12-24]

*Evidence that leans towards explicit instructions:*

- **Anthropic** says "Claude responds well to clear, explicit instructions". It recommends sequential numbered steps "when the order or completeness of steps matters". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]
- **Microsoft** says: "Be specific: Leave as little to interpretation as possible." [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering, published 2026-05-13, accessed 2026-12-24]
- **OpenAI** calls GPT-5.2 "prompt-sensitive and highly steerable". [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide, published 2025-12-11, accessed 2026-12-24] (Archived guide; foundational vocabulary only.)

*Research nuance:*

- **Over-specifying can also hurt.** Yang et al. find performance "can drop by 19% as we specify more requirements". [source: https://arxiv.org/html/2505.13360v2, published 2025-10-07, accessed 2026-12-24] (Foundational: also listed in ACL Findings 2026.)
- **Explaining why helps.** The model can generalise from an explanation: Anthropic's example replaces "NEVER use ellipses" with the reason behind the rule. [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]

**Worked example (illustrative).**

- *Instruction-style:* "1. Open the complaints file. 2. Count rows by category. 3. Make a bar chart."
- *Goal-style:* "Find which complaint categories explain the rise in claims complaints this year, so the COO can decide where to look first; use only the attached file; done when each claim about a trend cites a count from the file."

The goal-style version leaves the method to the agent but stays explicit about sources and "done".

**Where it breaks down or is misread.** The unit's claim that scripting each step "underuses an agent and makes it brittle" is **partly supported**. No controlled head-to-head study comparing the two styles was found. The defensible teaching line is a hybrid:

- state the outcome and the reasons;
- be explicit about constraints, format and stopping;
- prescribe steps only where order matters.

**Quotable line.** "Claude can generalize from the explanation." — Anthropic, *Prompting best practices*.

#### 3.4.3 (Topic 4.3) Delegation instead of dictation

**Idea.** Brief the agent as you would a capable colleague: give it the outcome and the context, not the keystrokes.

**Mechanism and evidence.**

- **Anthropic.** "Think of Claude as a brilliant but new employee who lacks context on your norms and workflows. The more precisely you explain what you want, the better the result." Anthropic's key test is to show the prompt to a colleague with minimal context: if they would be confused, Claude will be too. [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]
- **Hylak.** Hylak's heading is "Don't Write Prompts; Write Briefs". He advises treating the model "like a new hire" and giving "a ton of context". [source: https://www.latent.space/p/o1-skill-issue, published 2025-01-11, accessed 2026-12-24]
- **OpenAI.** OpenAI's current reasoning guide uses the labels "planners" for reasoning models and "workhorses" for GPT models. [source: https://developers.openai.com/api/docs/guides/reasoning-best-practices, published undated, accessed 2026-12-24]

**Worked example (illustrative).** A dictation-style prompt: "Summarise complaints." A delegation-style prompt: "You're helping the COO of a mid-size insurer prepare for a board meeting; the board wants to know whether claims delay is driving complaints; here are the complaint summaries and the claims process notes; tell me what the evidence supports and what it doesn't."

**Where it breaks down or is misread.**

- **Delegation does not mean less precision.** Anthropic pairs "brilliant" with "the more precisely you explain…". The gap the brief fills is context, not capability.
- **Do not attribute the "senior co-worker vs junior co-worker" analogy to OpenAI.** It was not found on the current page (section 9).

**Quotable line.** "a brilliant but new employee who lacks context" — Anthropic, *Prompting best practices*.

#### 3.4.4 (Topic 4.4) What goes wrong with vague prompts

**Idea.** An *under-specified* prompt leaves out requirements. The agent fills the gaps silently, rarely asks questions, and may stop too early or run too long.

**Mechanism and evidence.**

*Models fill gaps silently, and the fill is unstable* (Yang et al.):

- Models guess unspecified requirements well in some cases: in 41.1% of cases they reach above 98% accuracy on them.
- But "Under-specified prompts are 2x as likely to regress across model or prompt changes".
- 5.9% of unspecified requirements regress by more than 20% across model updates.
- Some secondary write-ups say "22x". The original says 2x.

[source: https://arxiv.org/html/2505.13360v2, published 2025-10-07, accessed 2026-12-24]

*Agents rarely ask unless told to* (Ambig-SWE):

- "Without explicit prompting, models almost never interact, even for severely underspecified inputs".
- Most models struggle to tell well-specified instructions from under-specified ones. Claude Sonnet 4 (89%) and Claude Sonnet 3.5 (84%) reached notable detection accuracy.

[source: https://arxiv.org/html/2502.13069v3, published 2026-02-21, accessed 2026-12-24]

*Providers' guidance on stopping, asking and scope:*

- **OpenAI, GPT-5.** OpenAI gives opposite instructions for different needs. To make the model less eager: "Get enough context fast… stop as soon as you can act". To make it more persistent: "Never stop or hand back to the user when you encounter uncertainty". OpenAI also advises a lower threshold for asking before payment or deletion. [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide, published undated, accessed 2026-12-24] (Archived; foundational vocabulary only.)
- **OpenAI, GPT-5.2.** Under uncertainty: ask 1–3 clarifying questions, or present 2–3 interpretations with labelled assumptions. "Never fabricate exact figures". [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide, published 2025-12-11, accessed 2026-12-24]
- **Anthropic.** Anthropic offers both a `<default_to_action>` prompt and a `<do_not_act_before_instructions>` prompt. It notes that Opus 4.5/4.6 tend to overengineer by "creating extra files, adding unnecessary abstractions". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]
- **Microsoft.** Microsoft advises giving the model an out, for example responding "not found" if the answer isn't present. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering, published 2026-05-13, accessed 2026-12-24]

**Worked example (illustrative).** The prompt "Look into the claims delays" can fail in three ways:

| Failure | What the agent does |
|---|---|
| Invented assumption | Assumes "claims" means motor claims only. |
| Stops too early | Reports after reading one table. |
| Runs too long | Drafts an unrequested process redesign. |

A Success section that states when to stop, when to ask, and what is out of scope targets all three.

**Where it breaks down or is misread.** The under-specification evidence comes from coding and software-engineering tasks. Applying it to claims-handling agents is an extrapolation.

**Quotable line.** "Without explicit prompting, models almost never interact" — Vijayvargiya et al., *Ambig-SWE*, 2026.

### LO5 — The GCS pattern (Goal–Context–Success)

GCS is **the program's own teaching framework**. No source read uses a pattern called "Goal–Context–Success". Its closest named relative is Hylak's brief anatomy: goal, return format, warnings, and context dump. [source: https://www.latent.space/p/o1-skill-issue, published 2025-01-11, accessed 2026-12-24] Every GCS element appears in provider guidance. GCS differs from that guidance in two ways:

- it leaves out output format, examples and steps as first-class slots;
- it raises success criteria into the prompt itself.

#### 3.5.1 (Topic 5.1) Goal

**Idea.** The Goal is one clear, outcome-focused objective: what should exist or be decided when the work is done.

**Mechanism and evidence.** Three providers give matching advice:

- **OpenAI:** be specific about the end goal. [source: https://developers.openai.com/api/docs/guides/reasoning-best-practices, published undated, accessed 2026-12-24]
- **Google:** "State your goal clearly and concisely." [source: https://ai.google.dev/gemini-api/docs/prompting-strategies, published undated, accessed 2026-12-24]
- **Hylak:** the Goal is the first section of a brief. [source: https://www.latent.space/p/o1-skill-issue, published 2025-01-11, accessed 2026-12-24]

**Worked example (illustrative).** A weak goal: "Speed up claims." A strong goal: "Find the 3 biggest causes of delay between first notification of loss and settlement in motor and home claims, and recommend fixes the COO can approve this quarter."

**Where it breaks down or is misread.** A goal written as the client's symptom ("make claims faster") rather than the root cause found in discovery points the agent at the wrong problem (see 3.7.4). "Single" matters: two goals in one prompt invite the agent to trade them off silently. That last point is the program's own framing and is not sourced.

**Quotable line.** "State your goal clearly and concisely." — Google, Gemini API *Prompt design strategies*.

#### 3.5.2 (Topic 5.2) Context: background, audience, constraints and sources

**Idea.** Context is everything the agent needs to pursue the goal well:

- why the work matters;
- who the output is for;
- what it must not do;
- what material to use and trust.

**Mechanism and evidence.**

| Context element | What the sources say |
|---|---|
| Background | Anthropic: giving the motivation behind instructions "can give Claude more information about your goals". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24] Hylak: a "context dump" that includes "everything that you've tried that didn't work". [source: https://www.latent.space/p/o1-skill-issue, published 2025-01-11, accessed 2026-12-24] |
| Constraints | Google: "Specify any constraints". [source: https://ai.google.dev/gemini-api/docs/prompting-strategies, published undated, accessed 2026-12-24] Microsoft: "Restrict the operational space". [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering, published 2026-05-13, accessed 2026-12-24] |
| Sources | Google's example adds a source document to make answers specific. [source: https://ai.google.dev/gemini-api/docs/prompting-strategies, published undated, accessed 2026-12-24] Microsoft: give the model an out when the answer isn't in the text. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering, published 2026-05-13, accessed 2026-12-24] |
| Audience | Supported only indirectly. Anthropic's text-to-speech example names who or what consumes the output, but no provider source read lists "audience" as a named slot. |

**Worked example (illustrative).**

- *Background:* the COO's concern is complaints and handling cost.
- *Audience:* the COO and the claims operations lead, who are non-technical and will challenge any unsupported number.
- *Sources:* only the attached claims extract and the claims-handling procedure.
- *Constraints:* no headcount recommendations; fraud-referral holds are out of scope; flag customer-identifying data rather than copying it.

**Where it breaks down or is misread.** More context is not always better. Long inputs degrade recall (see 3.1.3), so curate the context rather than dumping everything in. Note the tension with Hylak's "10x" advice: both hold, because the context must be relevant as well as rich.

**Quotable line.** "Whatever you think I mean by a 'ton' — 10x that." — Ben Hylak, *Latent Space*, 2025, on context.

#### 3.5.3 (Topic 5.3) Success criteria: a checkable definition of "done"

**Idea.** Success criteria say concretely how you, or the agent, can tell the work is finished and good enough.

**Mechanism and evidence.**

- **OpenAI** advises giving clear success criteria and encouraging the model to keep reasoning until they are met. [source: https://developers.openai.com/api/docs/guides/reasoning-best-practices, published undated, accessed 2026-12-24]
- **Anthropic** says: "Provide clear success criteria: Define what constitutes a successful answer". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]
- **Anthropic's evaluation docs** say criteria should be specific, measurable, achievable and relevant. Their bad example is "The model should classify sentiments well". Their good example is an F1 score of at least 0.85 on a held-out test set. [source: https://platform.claude.com/docs/en/test-and-evaluate/define-success, published undated, accessed 2026-12-24]
- **Stop conditions belong here too.** OpenAI advises defining when a task ends [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide, published undated, accessed 2026-12-24], or to "Keep iterating until additional searching is unlikely to materially change the answer" [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide, published 2025-12-11, accessed 2026-12-24].

**Worked example (illustrative).** "Done when every number traces to the claims file. If a field you need is more than 10% blank, stop and list what's missing instead of estimating."

**Where it breaks down or is misread.** GCS "Success" combines two different provider concepts:

- *in-prompt success criteria and stop rules*, which the agent acts on;
- *offline evaluation criteria*, which the team scores against (see LO8).

Teach them as linked but distinct. Yang et al.'s 19% drop also suggests using a few checkable criteria rather than an exhaustive specification.

**Quotable line.** "Define what constitutes a successful answer" — Anthropic, *Prompting best practices*.

#### 3.5.4 (Topic 5.4) Anatomy of a GCS prompt: template and before/after rewrite

**Idea.** A GCS prompt has three labelled blocks. The template below is the program's own and is illustrative.

> **Goal:** [one outcome, and the decision it informs]
> **Context:** Background · Audience · Sources (use and trust only…) · Constraints (scope, tone, what to avoid)
> **Success:** [checkable criteria; output format; when to stop or ask; how to label assumptions]

**Mechanism and evidence: official before/after pairs.** Anthropic publishes three pairs. [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]

| Lever | Less effective | More effective |
|---|---|---|
| Scope | "Create an analytics dashboard" | Adds "Include as many relevant features and interactions as possible. Go beyond the basics to create a fully-featured implementation." |
| Motivation | "NEVER use ellipses" | "Your response will be read aloud by a text-to-speech engine, so never use ellipses since the text-to-speech engine will not know how to pronounce them." |
| Action | "Can you suggest some changes to improve this function?" | "Change this function to improve its performance." |

OpenAI's GPT-5.2 guide contains no before/after pairs. Its migration advice begins "Switch models, don't change prompts yet." [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide, published 2025-12-11, accessed 2026-12-24]

**Worked example: claims-handling GCS rewrite (illustrative; not from any source; all systems and thresholds are invented).**

*Before (vague):*
> Our claims are too slow. Look into it and tell me how to speed them up.

*After (GCS):*
> **Goal:** Find the 3 biggest causes of delay in our motor and home claims process between first notification of loss (FNOL) and settlement, and recommend fixes the COO can approve this quarter. This informs a decision; do not change any system.
>
> **Context:**
> - *Background:* the COO's concern is customer complaints and rising handling cost.
> - *Audience:* the COO and the claims operations lead, who are non-technical, have 5 minutes, and will challenge any unsupported number.
> - *Sources:* use only the attached claims extract (FNOL date, assignment date, each status change, settlement date, claim type, handler team) and the claims-handling procedure. Do not use outside benchmarks unless supplied.
> - *Constraints:* no headcount-cut recommendations; fraud-referral holds are out of scope; flag customer-identifying data rather than copying it.
>
> **Success:**
> - Median and 90th-percentile cycle time per stage, by claim type, computed from the file, with the method shown.
> - The top 3 delay stages ranked by total claim-days lost, each with evidence and one fix whose estimated effect is labelled as an estimate.
> - Every number traceable to the file, and assumptions listed under "Assumptions".
> - If a needed field is missing or more than 10% blank, stop and list what's missing instead of estimating.
> - Output: one-page summary plus a table. Done when a claims lead could check each figure against the file.

*Where each part comes from:*

| Part of the rewrite | Source principle |
|---|---|
| Goal | OpenAI's end goal and Google's clear goal. |
| Motivation and audience | Anthropic's text-to-speech pattern. |
| Sources and the out | Google's document grounding and Microsoft's "give the model an out". |
| Success | Anthropic's specific, measurable criteria; GPT-5 stop conditions; GPT-5.2 labelled assumptions and "Never fabricate exact figures". |

**Where it breaks down or is misread.** GCS is narrower than provider guidance. Anthropic and Google rank output format and examples among the most reliable levers. Anthropic calls examples "one of the most reliable ways to steer… output format, tone, and structure". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24] So teach format inside Success and examples as optional Context. No official insurance-specific before/after example was found.

**Quotable line.** "Change this function to improve its performance." — Anthropic, *Prompting best practices* (its "more effective" example).

#### 3.5.5 (Topic 5.5) Iterating on GCS prompts

**Idea.** Prompt writing is a loop: run the prompt, inspect the weak output, trace the weakness to a missing Goal, Context or Success element, fix it, and re-test.

**Mechanism and evidence.**

- **Anthropic's evaluation-driven cycle.** "Building a successful LLM-based application starts with clearly defining your success criteria and then designing evaluations to measure performance against them." The workflow runs:
  1. Write test cases ("Don't forget edge cases!").
  2. Write a prompt.
  3. Test it.
  4. Refine it.
  5. Test on held-out evaluations.
  6. Ship.

  [source: https://platform.claude.com/docs/en/test-and-evaluate/define-success, published undated, accessed 2026-12-24]
- **Google** notes that prompt design "can sometimes require a few iterations". [source: https://ai.google.dev/gemini-api/docs/prompting-strategies, published undated, accessed 2026-12-24]
- **Anthropic** warns that newer models "might overtrigger on instructions that were needed for previous models". [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-24]
- **Documented case: Cursor.** OpenAI reports that Cursor softened a "maximize context" instruction after it made GPT-5 call search tools too often. This traces bad agent behaviour to a single prompt line. [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide, published undated, accessed 2026-12-24]
- **Yang et al.** Requirements-aware prompt optimisation improved results by 4.8% on average. [source: https://arxiv.org/html/2505.13360v2, published 2025-10-07, accessed 2026-12-24]

**Diagnostic: weak output → missing element (the program's own synthesis; no source states this mapping).**

| Symptom in the output | Likely missing element |
|---|---|
| Good quality, but the wrong problem was answered | Goal |
| Generic or ungrounded answer; invented facts | Context (sources, background) |
| Stops too early, runs too long, over-builds, or produces no clear deliverable | Success (criteria, stop rules, format) |

**Worked example (illustrative).** Version 1 of the claims prompt returns industry-average cycle times. The trace shows Context did not restrict sources, so the fix is "use only the attached extract". Version 2 then estimates figures for a stage whose dates are mostly blank. That traces to Success lacking a stop rule, so the fix is "if more than 10% blank, stop and list".

**Where it breaks down or is misread.** No source quantifies how many iterations are typical. Iterating against the same small test set risks overfitting to it (see 3.8.4).

**Quotable line.** "This cycle is central to prompt engineering." — Anthropic, *Define your success criteria*.

### LO6 — When goal-oriented prompting is enough

#### 3.6.1 (Topic 6.1) Decision framework: prompt alone vs GenAI workflow vs agentic workflow

**Idea.** The program judges which option to use on five criteria: frequency, volume, integrations, need for determinism, and risk. This five-criteria framework is **the program's own teaching framework**. It extends the pre-work's five solution options and the solution space of the three-spaces model. Three vendors document the principle behind it: start with the simplest option.

**Mechanism and evidence.**

- **Anthropic.** Anthropic recommends "finding the simplest solution possible, and only increasing complexity when needed". It says "optimizing single LLM calls with retrieval and in-context examples is usually enough" for many applications. It reserves agents for "open-ended problems where it's difficult or impossible to predict the required number of steps", noting that agentic systems "trade latency and cost for better task performance". [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24] (Foundational: canonical "simplest first" guidance.)
- **OpenAI.** OpenAI says agents add value in three cases:
  1. complex decision-making;
  2. rules that have become difficult to maintain;
  3. heavy reliance on unstructured data, with processing a home insurance claim as its example.

  "Otherwise, a deterministic solution may suffice." [source: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf, published undated, accessed 2026-12-24]
- **Microsoft Cloud Adoption Framework (CAF).** The CAF gives a three-step path:
  1. Structured, predictable tasks go to regular code or non-generative models.
  2. Static knowledge retrieval goes to classic retrieval-augmented generation (RAG): "If the task doesn't need tools or multistep reasoning, an agent is unnecessary".
  3. Agents fit tasks that need multistep decisions, use many tools or systems, or need adaptive behaviour.

  [source: https://learn.microsoft.com/azure/cloud-adoption-framework/ai-agents/business-strategy-plan, published 2026-02-13, accessed 2026-12-24]

**How the program's criteria line up with the sources (inference).**

| Program criterion | Closest source support |
|---|---|
| Need for determinism | CAF step 1 |
| Integrations | CAF "many tools or systems" |
| Risk | Anthropic's compounding errors; CAF's security and compliance boundaries |
| Frequency | No named source |
| Volume | No named source |

**Worked example (illustrative).** Suppose discovery finds that document-chasing drives the delay.

- Drafting one clear customer letter that lists missing documents is a **prompt**: it is one-off and needs no integration.
- Running that letter on every claim against the claims system, with an audit trail, is a **workflow**.
- Agentic behaviour would be justified only if each claim needed open-ended, multi-system investigation.

**Where it breaks down or is misread.** No source uses the phrase "prompt alone". Microsoft also splits "classic RAG, no agent" out as a tier of its own, which the program's three tiers do not separate.

**Quotable line.** "find the simplest solution possible, and only increasing complexity when needed" — Anthropic, *Building effective agents*.

#### 3.6.2 (Topic 6.2) Business problems where a prompt is enough

**Idea.** One-off, judgement-light tasks over documents you already have usually need only a good prompt. Examples include briefs, summaries, comparisons, drafts, policy Q&A and meeting synthesis.

**Mechanism and evidence.**

- **Microsoft CAF** names "FAQ bots, document search with summaries, and simple knowledge assistants" as cases where no agent is needed. [source: https://learn.microsoft.com/azure/cloud-adoption-framework/ai-agents/business-strategy-plan, published 2026-02-13, accessed 2026-12-24]
- **Anthropic** says single optimised calls are "usually enough" for many applications. [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]

The unit's specific examples are research briefs, comparisons, drafting communications, one-off data analysis, policy Q&A and meeting synthesis. Mapping them to CAF's "no agent" tier is an inference; no source lists them.

**Worked example (illustrative).** In the insurer case, each of these needs only a GCS prompt with the documents included:

- synthesising the notes from the COO meeting;
- comparing this year's complaint summaries with last year's;
- drafting the FDE's follow-up email.

**Where it breaks down or is misread.** No in-window usage study was read, so do not state usage statistics. "One-off data analysis" qualifies because it is one-off. Once the same analysis runs every week, it has outgrown a prompt (see 3.6.3).

**Quotable line.** "optimizing single LLM calls with retrieval and in-context examples is usually enough" — Anthropic, *Building effective agents*.

#### 3.6.3 (Topic 6.3) Signals that you've outgrown a prompt

**Idea.** The unit lists four signals: repeated runs, many systems involved, a need for auditability, and strict service levels (SLAs).

**Mechanism and evidence.**

- **Microsoft CAF:** tasks that are "clear, repeatable, and follow strict rules" go to code or non-generative models, which are "more reliable for fixed workflows". Agents fit when a task "uses many tools or systems" or "crosses security and compliance boundaries, has multiple teams involved". [source: https://learn.microsoft.com/azure/cloud-adoption-framework/ai-agents/business-strategy-plan, published 2026-02-13, accessed 2026-12-24]
- **OpenAI:** rulesets that have become "unwieldy" signal a need for an agent. [source: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf, published undated, accessed 2026-12-24]
- **Anthropic:** workflows offer predictability through predefined code paths. [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]

**Worked example (illustrative).** The complaint-comparison prompt from 3.6.2 has outgrown a prompt when:

- the COO wants it every Monday;
- it must pull data from the complaints system and the claims platform;
- the regulator may ask how each figure was produced.

**Where it breaks down or is misread.** The two exits from "prompt alone" lead in **opposite directions**:

- a need for determinism or auditability points to a fixed *workflow or code*;
- open-endedness points to an *agent*.

Outgrowing a prompt does not automatically mean building an agent. No source read names auditability or SLAs as triggers, so those two signals are the program's framing.

**Quotable line.** "Otherwise, a deterministic solution may suffice." — OpenAI, *A practical guide to building agents*.

#### 3.6.4 (Topic 6.4) Over-engineering as an anti-pattern

**Idea.** Building a workflow or agent that a prompt could have handled adds cost, latency and risk without adding value.

**Mechanism and evidence.**

- **Gartner prediction.** Gartner predicted that "over 40% of agentic AI projects will be canceled by the end of 2027". It gave the causes as "escalating costs, unclear business value or inadequate risk controls". The basis was a January 2025 poll of 3,412 webinar attendees. Gartner also said only "about 130" of the thousands of agentic AI vendors are real ("agent washing"). [source: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027, published 2025-06-25, accessed 2026-12-24]
  - *Justification for use:* this is the only dated analyst statement on over-building in the notes.
  - *Caveats:* it falls **outside the evidence window**, and it is a prediction from a webinar poll, not a measured outcome.
- **Anthropic** names "higher costs, and the potential for compounding errors" as the price of autonomy. [source: https://www.anthropic.com/engineering/building-effective-agents, published 2024-12-19, accessed 2026-12-24]

**Worked example (illustrative).** The board wants "an AI solution within the quarter". Before discovery, the team scopes a multi-agent claims platform. Discovery then shows the main delay is missing customer documents. A GCS-prompted letter-drafting step, followed by a simple workflow, addresses the cause at a fraction of the cost.

**Where it breaks down or is misread.**

- Do not phrase the Gartner figure as "40% of agent projects fail".
- Do not use MIT NANDA's "95%" figure: the original report was not traced (section 9).
- No measured in-window data on cancelled or over-built agent projects was found.

**Quotable line.** "Many use cases positioned as agentic today don't require agentic implementations." — Anushree Verma, Gartner, 2025.

### LO7 — FDE discovery as meta-prompting

#### 3.7.1 (Topic 7.1) The FDE mindset: embed with the client and solve the real problem

**Idea.** Pre-work gave learners a working definition of the Forward Deployed Engineer (FDE). It also taught the difference between a client's *request* and the client's *problem*. This topic does not re-teach either. It extends them into a working habit for the first day on site:

- embed with the client;
- scope what the client actually needs before building anything;
- treat the stated request as a hypothesis to test, not a specification.

**Mechanism and evidence.** Several sources describe the role, and they frame it differently. No single company's version should define it.

- **Engineering framing (practitioner newsletter).** Gergely Orosz describes FDEs as engineers who "embed with customers, understand their domain, and co-develop solutions". He says their responsibilities "look similar to those of a startup CTO". He reports that Ramp's FDE team lists "Always Be Scoping" first. This is second-hand through Orosz. Palantir historically framed the role as "one customer, many capabilities", in contrast with "one capability, many customers". [source: https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers, published 2025-08-12, accessed 2026-12-24] (Foundational: dated description of the role. No in-window role description was read.)
- **Economic framing (VC essay).** a16z writes that "Enterprise AI products need substantial implementation work". It describes FDEs as essential to onboard, customise and maintain AI agents. [source: https://a16z.com/services-led-growth/, published 2025-06-04, accessed 2026-12-24] (Foundational. Read through a mirror; the author and date are not confirmed on a16z.com; see section 9.)

**Worked example (illustrative).**

- The COO's request is "an AI solution to make claims faster".
- The FDE treats "claims are too slow" as a symptom and the AI request as one possible answer.
- Before proposing anything, the FDE sits with claims handlers, looks at the claim records, and asks where claims wait.

**Where it breaks down or is misread.** "Solve the real problem, not the stated one" is the program's own phrasing. The closest documented principle is "Always Be Scoping". The FDE works with specialists and does not replace them. The sources also differ in emphasis: a16z treats implementation as a commercial moat, while Orosz treats the FDE as an engineering role. Present both views.

**Quotable line.** "embed with customers, understand their domain, and co-develop solutions" — Gergely Orosz, *The Pragmatic Engineer*, 2025.

#### 3.7.2 (Topic 7.2) Symptoms vs root causes: beyond the Five Whys

**Idea.** Pre-work taught symptoms versus root causes, with the Five Whys as one technique. This topic does not re-teach the Five Whys. It extends it. The Five Whys follows a single causal chain, so pair it with methods that can show several causes at once:

- **Current-state walkthroughs:** following real work through the process as it happens today.
- **Pain-point mapping:** marking where users or staff struggle.

**Mechanism and evidence.** Alan Card's peer-reviewed critique of the Five Whys makes five points:

- It forces analysis down one causal pathway, and different teams produce different "whys".
- It limits improvement to a single root cause, although incidents rarely have just one.
- It assumes the fifth, most distal "why" is the best place to intervene.
- Its popularity lacks evidence of effectiveness.
- Its Toyota pedigree does not transfer well to other settings.

[source: https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full, published 2016-09-02, accessed 2026-12-24] (Foundational: the peer-reviewed critique; no newer one was read.)

AHRQ PSNet's summary notes that Card still sees value in the Five Whys as a *teaching tool*, but argues it "oversimplifies complex problems". [source: https://psnet.ahrq.gov/issue/problem-5-whys, published undated, accessed 2026-12-24]

**Worked example (illustrative).** "Claims are too slow" probably has several causes at once:

- chasing customer documents;
- handoffs between teams;
- a triage backlog;
- waits for third-party loss adjusters.

A single Five Whys chain would pick one of these. A walkthrough of the last slow claim, plus a stage-by-stage map of where claims wait, shows all of them. Applying Card's critique to insurance is an inference; it was not tested there.

**Where it breaks down or is misread.** Card's recommendation that the Five Whys "should be abandoned" refers to accident investigation in health care, not to all discovery work. The other techniques the unit names were **not read**: current-state walkthroughs, pain-point mapping, fishbone diagrams and process mapping. They are established methods, but this brief has no citation for them (section 9).

**Quotable line.** "the use of '5 whys' should be abandoned" — Alan J. Card, *BMJ Quality & Safety*, 2017 (on health-care accident investigation).

#### 3.7.3 (Topic 7.3) Structuring the discovery interview

**Idea.** A discovery interview is a planned conversation with the client to learn the real problem and its context. The unit's structure covers:

- a question bank;
- stakeholders;
- data and sources;
- constraints;
- what success looks like.

This structure is **the program's own teaching framework**. It has not been checked against any elicitation standard.

**Mechanism and evidence.** Only one source on interviews was read. LLMREI tested LLM-run requirements-elicitation interviews in 33 simulated stakeholder interviews. The LLM "makes a similar number of errors compared to human interviewers" and extracts "a large portion of requirements". [source: https://arxiv.org/abs/2507.02564, published 2025-07-03, accessed 2026-12-24] (Foundational: the only elicitation-interview study in the notes.) The standards on elicitation were **not read**: IIBA BABOK v3, ISO/IEC/IEEE 29148, Teresa Torres' *Continuous Discovery Habits* and Rob Fitzpatrick's *The Mom Test* (section 9).

**Worked example (illustrative question bank for the COO; program-authored).**

| Area | Sample questions |
|---|---|
| Symptom vs cause | "Walk me through the last claim that took longest. Where did it wait, and for what?" · "What share of open claims are waiting on customer documents, internal review, or third parties?" · "How many handoffs does a typical motor or home claim pass through?" · "Which complaint categories are rising: delay, communication or outcome?" |
| Stakeholders | Who owns claims operations? Who handles complaints? Who speaks to the regulator? |
| Data and sources | Which systems of record exist (claims platform, document store)? What data access is allowed, and what are the limits on personal data? |
| Constraints | What are the regulator's expectations? How are third-party loss adjusters involved? The board's one-quarter timeline. |
| Success | Cycle time by stage, complaint rate, time to first update, and the share of claims stalled for documents. Baseline each one before choosing an AI pattern. |

**Where it breaks down or is misread.** Do not present this structure as an industry standard. The "walk me through the last…" question reflects story-based interviewing, but the brief has no citation for that technique.

**Quotable line.** "makes a similar number of errors compared to human interviewers" — Korn, Gorsch and Vogelsang, *LLMREI*, 2025.

#### 3.7.4 (Topic 7.4) Mapping interview answers to GCS

**Idea.** Each GCS element is filled from a different part of the discovery findings:

| Discovery finding | GCS element |
|---|---|
| The root cause | Goal |
| The environment and constraints | Context |
| The client's key performance indicators (KPIs) | Success |

This mapping is **the program's own teaching framework**. No source read links discovery findings to prompt sections. It extends the pre-work's baselines and success criteria into the prompt itself.

**Mechanism and evidence.**

- **Adjacent support only.** OpenAI advises confirming that a use case meets its criteria before building, which ties discovery findings to the design choice. [source: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf, published undated, accessed 2026-12-24]
- **Real regulatory context for Context and Success.** The insurer is illustrative, but its regulatory backdrop is real. In November 2026 the UK Financial Conduct Authority (FCA) and the Financial Ombudsman Service published a joint report. It asks insurers to:
  - handle claims "promptly, clearly and fairly";
  - "keep claims moving";
  - give "clear and timely updates";
  - take responsibility for third parties acting for them.

  The FCA reports that 79% of claimants are satisfied with claims handling, and that it has opened 6 insurance Consumer Duty investigations, 3 of which involve possible poor claims handling. [source: https://www.fca.org.uk/news/news-stories/insurance-firms-called-improve-claims-handling, published 2026-11-19, accessed 2026-12-24]

**Worked example: discovery-to-GCS mapping (illustrative; the insurer and its findings are invented; the FCA expectations are real and sourced above).**

| Discovery finding (illustrative) | GCS slot | Resulting prompt text |
|---|---|---|
| Root cause hypothesis: most delayed claims wait on customer documents, not on internal review | **Goal** | "Reduce document-chasing delay: identify which claim types stall waiting for documents and draft the request letter that would prevent it." This replaces "make claims faster". |
| Systems: claims platform and document store; personal-data limits; third-party loss adjusters; FCA expectation to "keep claims moving" with "clear and timely updates"; board timeline of one quarter | **Context** | Background, sources to use and trust, constraints (no personal data copied; no system changes), and audience (COO and claims operations lead). |
| KPIs the COO cares about: cycle time by stage, complaint rate, time to first update, share of claims stalled for documents | **Success** | "Report median and 90th-percentile days waiting for documents by claim type from the extract; done when each figure traces to the file; list missing fields instead of estimating." |

**Where it breaks down or is misread.**

- The FCA news page does **not** name specific causes of delay, such as document requests or handoffs. Do not attribute those to the FCA.
- Treating KPIs as success criteria for prompt output is an inference. The same KPIs can also serve as evaluation criteria (see LO8).

**Quotable line.** "keep claims moving" — UK Financial Conduct Authority, November 2026, on insurers' claims handling.

#### 3.7.5 (Topic 7.5) Discovery as meta-prompting

**Idea.** *Meta-prompting* means using an LLM to help produce or improve prompts and plans. In discovery it has three uses:

- drafting interview questions;
- finding gaps in what the FDE has learned;
- critiquing the draft GCS prompt.

**Mechanism and evidence.**

- **The research technique.** Suzgun and Kalai's meta-prompting "transforms a single LM into a multi-faceted conductor". One model breaks a task into subtasks for "expert" instances, then integrates and checks the results. With GPT-4 and a Python interpreter, it surpassed standard prompting by 17.1%, averaged over Game of 24, Checkmate-in-One and Python Programming Puzzles. [source: https://arxiv.org/abs/2401.12954, published 2024-01-23, accessed 2026-12-24] (Foundational: the named origin of the technique.)
- **LLM-run elicitation.** LLMREI shows LLM-run elicitation interviews with error counts comparable to human interviewers, in simulation. [source: https://arxiv.org/abs/2507.02564, published 2025-07-03, accessed 2026-12-24]
- **Newer work found but not read.** In-window papers were found by title only: ReqElicitGym (Feb 2026) and "From Chat to Interview" (May 2026). See section 9.

**Worked example (illustrative).** The FDE uses meta-prompting in three steps:

1. Give a model the annual report and complaint summaries. Ask it to draft 15 discovery questions for the COO, grouped by Goal, Context and Success.
2. After the interview, ask it which GCS slots the notes leave empty or vague.
3. Ask it to critique the draft GCS prompt against the success criteria.

The FDE decides what to keep.

**Where it breaks down or is misread.**

- The meta-prompting gains were measured on puzzle and coding benchmarks, not on business discovery. Do not present them as improvements in discovery quality.
- Vendor prompt-generation tools were not checked, so do not name them as current features. These include Anthropic's prompt generator and improver, OpenAI Playground prompt tools and Foundry prompt tools (section 9).

**Quotable line.** "transforms a single LM into a multi-faceted conductor" — Suzgun and Kalai, *Meta-Prompting*, 2024.

### LO8 — Evaluating LLM outputs and managing hallucinations

#### 3.8.1 (Topic 8.1) Why evaluation matters: "looks right" is not "is right"

**Idea.** Pre-work set out software testing and AI evaluation as complementary questions; this topic does not re-teach that distinction. Here, *evaluation* means systematically checking model outputs against evidence, because a polished answer can still be wrong.

**Mechanism and evidence.** Fluent output comes from next-token prediction, not from verification (see 3.1.1).

- **Vectara Hallucination Leaderboard (current).** Vectara asks models to summarise documents "using only the facts presented in the document". Its own HHEM-2.3 model then judges the summaries over a dataset of more than 7,700 articles. [source: https://github.com/vectara/hallucination-leaderboard, published undated, accessed 2026-12-24]
  - Lowest rates: 1.8% (antgroup/finix_s1_32b) and 3.1% (gpt-5.4-nano).
  - Frontier models: gpt-5.5 9.3%, claude-opus-5-5 9.9%, gpt-5.6-sol 12.4%, gemini-3-pro-preview 13.6%.
  - Within one model family, bigger is not reliably better: gpt-5.4-nano scored 3.1% and gpt-5.4-pro 8.3%.
- **GPT-5.5 System Card.** OpenAI reports that GPT-5.5's individual claims are "23% more likely to be factually correct". Yet its responses contain an error only "3% less often", because it "tends to make more factual claims per response". The evaluation set is user-flagged conversations, which OpenAI says are "not a representative slice of all production traffic". [source: https://deploymentsafety.openai.com/gpt-5-5, published 2026-04-23, accessed 2026-12-24]
- **Legal research tools.** Commercial legal AI tools marketed as avoiding hallucinations still hallucinated "between 17% and 33% of the time". [source: https://arxiv.org/abs/2405.20362, published 2024-05-30, accessed 2026-12-24] (Foundational: no newer peer-reviewed audit of commercial retrieval-based products was found.)
- **Biographies.** ChatGPT's FActScore on people's biographies was 58%. [source: https://arxiv.org/abs/2305.14251, published 2023-05-23, accessed 2026-12-24] (Foundational: the original atomic-fact metric.)

**Worked example (illustrative).** The Foundry model returns a well-formatted "client research doc" on the insurer. It is confident, cleanly laid out, and includes one premium figure that appears nowhere in the annual report. Nothing in the formatting signals the error.

**Where it breaks down or is misread.**

- Vectara is a vendor scoring with its own model, and the leaderboard tests grounded summarisation. Do not present its numbers as "how often model X lies".
- Say whether a figure is measured per claim or per response. The GPT-5.5 card shows the two can move differently.

**Quotable line.** "hallucinate between 17% and 33% of the time" — Magesh et al., Stanford, 2024.

#### 3.8.2 (Topic 8.2) Building a gold test set

**Idea.** A *gold test set* has three parts:

- representative inputs;
- an expert-written reference answer for each input;
- each reference answer broken into *atomic facts*, meaning single checkable claims.

**Mechanism and evidence.**

- **Husain and Shankar** recommend starting with error analysis. Annotate at least about 30 traces yourself, group the notes into a failure taxonomy, and continue until new traces stop revealing new failures. Start from about 100 diverse traces. LLM judges need about 100–200 labelled examples per failure mode. They prefer binary pass/fail labels to Likert scales, and warn that synthetic data "can't show how often a failure happens in production". [source: https://hamel.dev/blog/posts/evals-faq/, published 2026-09-18, accessed 2026-12-24]
- **FActScore** splits a generation into atomic facts and reports the percentage supported by a reliable knowledge source. Its automated estimator had an error rate below 2%. [source: https://arxiv.org/abs/2305.14251, published 2023-05-23, accessed 2026-12-24]
- **SAFE** splits a long response into facts and checks each one with Google Search. It agreed with crowdsourced annotators 72% of the time on about 16,000 facts, won 76% of 100 sampled disagreements, and was more than 20× cheaper. [source: https://arxiv.org/abs/2403.18802, published 2024-03-27, accessed 2026-12-24] (Foundational: the original automated fact-splitting method.)
- **NIST** recommends assessing accuracy "by comparing it to known ground truth data". [source: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf, published 2024-07 (day not shown), accessed 2026-12-24] (Foundational: US standards body profile; no newer edition read.)

**Worked example (illustrative recipe for the insurer).**

1. Pick a sample of questions that the Discovery Brief must answer, such as the claims KPIs and the product lines.
2. Have a domain expert, played by the mentor, write the reference answers from the annual report and process notes.
3. Split each answer into atomic gold facts.
4. Store each fact next to its question so that both humans and LLM judges can score against it.

**Where it breaks down or is misread.** SAFE's 72% agreement shows that automated fact-splitting is useful but cannot replace expert labelling.

**Quotable line.** "Error analysis is the most important activity in evals." — Hamel Husain and Shreya Shankar, 2026.

#### 3.8.3 (Topic 8.3) Fact-level precision and recall

**Idea.**

- **Precision** = correct facts stated ÷ all facts stated. It asks: of what the model said, how much is right?
- **Recall** = gold facts captured ÷ all gold facts. It asks: of what it should have said, how much did it say?

**Mechanism and evidence.**

- **FActScore is a precision measure:** the share of atomic facts that a knowledge source supports. [source: https://arxiv.org/abs/2305.14251, published 2023-05-23, accessed 2026-12-24]
- **SAFE's F1@K** combines precision with a recall measured against K, "a hyperparameter for the user's preferred response length". [source: https://arxiv.org/abs/2403.18802, published 2024-03-27, accessed 2026-12-24] The paper-body formula below is from the notes and was not confirmed from the abstract (section 9):
  - Prec = S/(S+N)
  - R_K = min(S/K, 1)
  - F1@K = 2·Prec·R_K/(Prec+R_K)
- **Microsoft Foundry's evaluators** carry the same two ideas. Groundedness covers "the precision aspect". Response Completeness "focuses on the recall aspect" against ground truth, and is in preview. Both are scored 1–5 with Pass/Fail at a default threshold of 3. [source: https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-evaluators/rag-evaluators, published undated, accessed 2026-12-24]
- **Two documented tradeoffs:**
  - *More claims per answer:* GPT-5.5 makes more claims per response, so per-claim accuracy rises while the share of responses with an error barely falls. [source: https://deploymentsafety.openai.com/gpt-5-5, published 2026-04-23, accessed 2026-12-24]
  - *Abstention:* abstaining 52% of the time went with a 26% error rate, against 75% error at 1% abstention. [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24]

**Worked example: precision and recall on insurer facts (illustrative; fictional insurer and invented numbers).**

The gold set holds 8 atomic facts about the insurer's home-insurance product, G1–G8. Examples: "excess is £250", "accidental damage is an add-on", "claims line open 24/7".

The model's answer states 7 facts:

- 5 match gold facts G1–G5.
- 1 is true but not in the gold set: "policies can be paid monthly". It was verified against the policy document.
- 1 is fabricated: "includes free legal cover up to £100,000". Nothing supports it.
- Gold facts G6–G8 are absent.

Scoring with the unit's labels:

| Label | Count | Applies to |
|---|---|---|
| Correct | 5 | Stated facts that match gold |
| Correct, extra and verified | 1 | A true stated fact that is not in gold |
| Wrong | 0 | Stated facts that contradict a gold or source fact |
| Made up | 1 | Stated facts with no support in gold or sources |
| Not found | 3 | Gold facts absent from the answer (G6–G8) |

The metrics:

| Metric | Calculation | Result |
|---|---|---|
| Recall | 5 ÷ 8 (the extra fact never counts toward recall) | **62.5%** |
| Precision, strict (anything not in gold counts as unconfirmed) | 5 ÷ 7 | **71.4%** |
| Precision, verified (the true extra fact counts as correct) | 6 ÷ 7 | **85.7%** |
| F1 = 2PR ÷ (P+R), strict | | **66.7%** |
| F1 = 2PR ÷ (P+R), verified | | **72.3%** |
| SAFE-style F1@8 for comparison | S = 6, N = 1, Prec = 85.7%, R_8 = 75% | **80.0%** |

F1@K is higher here because its "recall" counts supported facts against a target length, not against the gold list. So it is not the same as gold-set recall.

How to treat a fact that is correct but not in the gold set (a researcher's recommendation, consistent with FActScore and SAFE, which score against a knowledge source):

1. Verify it against the source documents.
2. If it checks out, count it toward precision but not recall, and flag it for experts to consider adding to the gold set.
3. If it cannot be verified, label it "made up".
4. Always report which precision convention you used.

**Where it breaks down or is misread.**

- Foundry's 1–5 scores are judgements by an LLM, not literal fact-count ratios. Teach them as approximations of precision and recall.
- In insurance, a made-up fact usually costs more than a missing one, so the pass marks should weight precision accordingly. This is an inference.

**Quotable line.** "Response completeness focuses on the recall aspect of the response." — Microsoft Learn, Foundry RAG evaluators.

#### 3.8.4 (Topic 8.4) The limits of a gold set

**Idea.** A gold set is a small, fixed sample. A high score shows good performance on that sample. It does not show safety on all inputs.

**Mechanism and evidence.**

- **NIST AI 600-1** advises:
  - avoiding extrapolation "from narrow, nonsystematic, or anecdotal assessments";
  - documenting benchmark limitations, "including possible training/test data cross-contamination";
  - noting that confabulation is especially likely for "open-ended, long-form prompts and specialized domains".

  [source: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf, published 2024-07 (day not shown), accessed 2026-12-24]
- **Husain and Shankar** warn that generic metrics "can create false confidence". They advise keeping a held-out test split as "the test set for a final check". [source: https://hamel.dev/blog/posts/evals-faq/, published 2026-09-18, accessed 2026-12-24]
- **OpenAI** says its own evaluation set is "not a representative slice of all production traffic". [source: https://deploymentsafety.openai.com/gpt-5-5, published 2026-04-23, accessed 2026-12-24]
- **Accuracy-only scoring** can make a guessing model look better than a calibrated one. [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24]

**Misreading tested: "a high gold-set score means the model is safe on all inputs."** This is false, for six reasons:

1. **Sampling.** The set covers only the failures found during error analysis.
2. **Coverage gaps.** Long-form and specialised prompts are the riskiest, and they may be missing from the set.
3. **Distribution shift.** Production inputs differ from the test inputs, and knowledge goes stale.
4. **Overfitting.** Tuning prompts repeatedly against the same set inflates the score.
5. **Contamination.** Public test items may appear in training data.
6. **Metric choice.** Accuracy-only metrics hide error rates.

**Worked example (illustrative).** The gold set covers 20 facts drawn from the annual report. The model scores well. But the claims process notes and complaint summaries are only partly sampled, so a fabricated "average settlement time" taken from the notes would go undetected. That is a coverage gap, and the reason section 3.8.6 exists.

**Where it breaks down or is misread.** No dated 2026 study quantifying gold-set overfitting for LLM applications was found.

**Quotable line.** "Avoid extrapolating performance from narrow, nonsystematic, or anecdotal assessments" — NIST AI 600-1, 2024 (wording via the fetch tool; verify in the PDF).

#### 3.8.5 (Topic 8.5) Hallucination types

**Idea.** A *hallucination* is a fluent output that is false or unsupported. The unit names four types:

- fabricated facts;
- wrong attribution;
- unsupported inference;
- outdated information.

**Mechanism and evidence.**

- **Huang et al. (ACM TOIS)** split hallucinations into two families:
  - *Factuality* hallucinations: "the discrepancy between generated content and verifiable real-world facts". Subtypes are factual contradiction and factual fabrication.
  - *Faithfulness* hallucinations: divergence from the user's input, or a lack of self-consistency. Subtypes are instruction, context and logical inconsistency.

  They treat outdated knowledge as a **cause**: "LLMs' parametric knowledge cannot be updated in real-time". [source: https://arxiv.org/abs/2311.05232, published 2023-11-09, accessed 2026-12-24] (Foundational: the peer-reviewed taxonomy.)
- **NIST** uses *confabulation* as the umbrella term: systems that "generate and confidently present erroneous or false content". [source: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf, published 2024-07 (day not shown), accessed 2026-12-24]
- **Farquhar et al.** use "confabulation" more narrowly, for claims that are both wrong and arbitrary. [source: https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750, published 2024-06-19, accessed 2026-12-24]

**How the unit's types map to sourced categories.**

| Unit type | Closest sourced category | Fit |
|---|---|---|
| Fabricated facts | Factual fabrication (Huang); confabulation (NIST) | Clean |
| Wrong attribution | Factual contradiction, entity or relation error; or context inconsistency, when attributed to a provided document | Partial: not a top-level category |
| Unsupported inference | Logical or context inconsistency; overclaim | Partial |
| Outdated information | A *cause* (knowledge boundary); the output is a factual contradiction | Differs |

The unit's list also has no explicit place for **instruction inconsistency** (ignoring the user's directive) or **self-contradiction**. Both are hallucinations in Huang et al.

**Worked example (illustrative).** In the insurer research doc:

| Error in the doc | Type |
|---|---|
| "Includes free legal cover" | Fabricated |
| A complaint statistic credited to the annual report when it came from the complaint summaries | Wrong attribution |
| "Complaints rose because of slow triage", with no supporting data | Unsupported inference |
| Last year's reserve figure quoted as current | Outdated information |

**Where it breaks down or is misread.** Present "outdated information" as both a type of output and a cause. Note that "confabulation" means different things in NIST and in Farquhar et al.

**Quotable line.** "generate and confidently present erroneous or false content" — NIST AI 600-1, 2024.

#### 3.8.6 (Topic 8.6) Detecting hallucinations outside the gold set

**Idea.** Where no reference answer exists, combine several checks. Each one catches a different kind of error and has a documented blind spot.

**Mechanism and evidence, method by method.**

- **Checking claims against sources.**
  - *How it works:* Foundry's Groundedness evaluator scores how well a response aligns with the given context "without fabricating content". Groundedness Pro, in preview, returns True or False via Azure AI Content Safety. [source: https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-evaluators/rag-evaluators, published undated, accessed 2026-12-24]
  - *Limit (inference):* if retrieval returns the wrong documents, an answer can be grounded and still wrong. That is why Foundry pairs Groundedness with a separate Retrieval evaluator.
- **Demanding citations.**
  - *How it works:* Anthropic advises having the model cite quotes for each claim, and "If it can't find a quote, it must retract the claim". [source: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, published undated, accessed 2026-12-24]
  - *Limit:* legal tools that cited sources still hallucinated 17–33% of the time. [source: https://arxiv.org/abs/2405.20362, published 2024-05-30, accessed 2026-12-24]
- **Self-consistency (running it several times).**
  - *SelfCheckGPT* samples several responses; where they diverge, a fact is likely hallucinated. It needs no database or log-probabilities, but it was evaluated on GPT-3 biography passages. [source: https://arxiv.org/abs/2303.08896, published 2023-03-15, accessed 2026-12-24] (Foundational: the original black-box method.)
  - *Semantic entropy* clusters sampled answers by meaning and computes entropy over the clusters. It misses consistent errors, and "does not help when LLM outputs are systematically bad". [source: https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750, published 2024-06-19, accessed 2026-12-24] (Foundational: peer-reviewed in *Nature*.)
- **LLM-as-judge (a second model grading the output).**
  - *How it works:* GPT-4 judges agreed with human preferences over 80% of the time.
  - *Limit:* they show position, verbosity and self-enhancement biases. [source: https://arxiv.org/abs/2306.05685, published 2023-06-09, accessed 2026-12-24] (Foundational: the original judge-reliability study.)
  - *Calibration:* Husain and Shankar advise validating judges against human labels, using train/dev/test splits, measuring true-positive and true-negative rates, and using at least 50 pass and 50 fail examples. [source: https://hamel.dev/blog/posts/evals-faq/, published 2026-09-18, accessed 2026-12-24]
- **Human spot checks.**
  - *How it works:* human annotation of real traces is the foundation. [source: https://hamel.dev/blog/posts/evals-faq/, published 2026-09-18, accessed 2026-12-24]
  - *Limit:* humans are costly, and non-experts are not automatically right. Crowd annotators lost 76% of sampled disagreements with SAFE. [source: https://arxiv.org/abs/2403.18802, published 2024-03-27, accessed 2026-12-24]

**Worked example (illustrative).** The client research doc is checked four ways:

1. Every claim must quote the annual report or process notes.
2. The prompt is run three times, and any fact that differs between runs is flagged.
3. Groundedness is run with the source documents as context.
4. The FDE hand-checks every figure that will reach the COO.

**Where it breaks down or is misread.** No single method is enough:

- Self-consistency catches arbitrary errors.
- Groundedness catches unsupported-by-context errors.
- Citations make errors auditable but do not prevent them.
- Judges scale coverage but need human calibration.

**Quotable line.** "does not help when LLM outputs are systematically bad" — Farquhar et al., *Nature*, 2024.

#### 3.8.7 (Topic 8.7) Remediation before sharing

**Idea.** Before any output reaches the client:

- ground it in sources;
- tighten the GCS constraints;
- allow "I don't know";
- run a review checklist.

**Mechanism and evidence.**

- **Anthropic** lists: "Explicitly give Claude permission to admit uncertainty". Extract word-for-word quotes first. Cite quotes for each claim and retract uncited ones. "only use information from provided documents". Compare repeated runs. [source: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations, published undated, accessed 2026-12-24]
- **OpenAI** advises evaluations to "Penalize confident errors more than you penalize uncertainty". [source: https://openai.com/index/why-language-models-hallucinate/, published 2025-09-05, accessed 2026-12-24]
- **Grounding is necessary but not sufficient.** Retrieval-based legal tools still hallucinated. [source: https://arxiv.org/abs/2405.20362, published 2024-05-30, accessed 2026-12-24]
- **Foundry evaluators as gates.** Groundedness (precision), Response Completeness (recall; preview) and Retrieval each pass or fail at a default threshold of 3. For agents, context can be taken from tool results. [source: https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-evaluators/rag-evaluators, published undated, accessed 2026-12-24]
- **NIST** advises verifying sources and citations before deployment and during monitoring. [source: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf, published 2024-07 (day not shown), accessed 2026-12-24]

**Worked example: pre-share checklist for the Discovery Brief (illustrative; synthesised from the sources above, not a published checklist).**

1. Every claim traces to a quoted source.
2. Uncited claims are removed.
3. Figures and dates are checked against the source of record.
4. Answers say "not found" rather than guess.
5. Groundedness and completeness checks pass.
6. A human checks a sample of high-stakes items.
7. The team's own rubric scores "I don't know" above a wrong answer.

**Where it breaks down or is misread.** Remediation lowers risk but does not remove it. A "say I don't know" instruction raises precision at the cost of recall (see 3.8.3). No Foundry page dedicated to remediation, as opposed to evaluation, was read.

**Quotable line.** "Penalize confident errors more than you penalize uncertainty" — OpenAI, *Why language models hallucinate*, 2025.

## 4. Platform and product facts

Every fact below comes from a page published or updated on or after 24 June 2026, unless it is flagged otherwise. Section 9 explains how each undated or conflicting page was checked for currency.

### 4.1 Names and renamings

| Unit wording | Current official name | What to do | Source |
|---|---|---|---|
| "Microsoft Foundry" | **Microsoft Foundry** (formerly "Azure AI Studio / Azure AI Foundry"). "Azure AI Services" is now "Foundry Tools". The portal "Foundry (classic)" has become "Foundry". | Keep as written. | [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-24] |
| "**Azure ML Studio**" | **Azure Machine Learning studio** (lower-case "studio"). The string "Azure ML Studio" does not appear on the official page. | **Change the wording in the unit.** | [source: https://learn.microsoft.com/en-us/azure/machine-learning/overview-what-is-azure-machine-learning, published 2026-09-04, accessed 2026-12-24] |
| "Foundry models" | **Foundry Models** (capitalised service and catalogue name). Azure OpenAI is now "Azure OpenAI in Microsoft Foundry Models". | Capitalise as "Foundry Models" when it means the service. | [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-24]; [source: https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits, published 2026-08-20, accessed 2026-12-24] |
| "Foundry SDK" | The Learn pages use "Foundry SDK" for `azure-ai-projects` 2.x together with the OpenAI client. | Acceptable. Name the package. | [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview, published 2026-10-06, accessed 2026-12-24] |
| (agents) | **Foundry Agent Service**: "a managed platform for building, deploying, and scaling AI agents". | Use this name. | [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24] |

**Hub-based projects.** Microsoft's page says: "Hub-based projects are accessible in the Foundry (classic) portal. New investments are focused on Foundry projects in the new portal." [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-24] Week 1 should therefore use the new Foundry portal and Foundry projects. No retirement date was found for hub-based projects or for Foundry (classic).

**Azure Machine Learning studio and Foundry.** Microsoft says only that "Both Azure Machine Learning studio and Microsoft Foundry allow you to work with LLMs". It gives no guidance on when to use which. [source: https://learn.microsoft.com/en-us/azure/machine-learning/overview-what-is-azure-machine-learning, published 2026-09-04, accessed 2026-12-24] The Week 1 concepts do not depend on Azure Machine Learning studio. The curriculum team should decide what role it plays in the unit.

### 4.2 Projects, deployments and model calls

**Projects.** New Foundry uses a single **Foundry resource** that contains **projects**. This replaces the older "Hub + Azure OpenAI + Azure AI Services" arrangement. [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-24] A project's endpoint has the form `https://<resource-name>.services.ai.azure.com/api/projects/<project-name>`. [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview, published 2026-10-06, accessed 2026-12-24]

**Deployments.** Microsoft defines them this way: "Foundry uses deployments as aliases for model access. A deployment gives a model a name and a set of configurations. You access a model by using its deployment name in your requests." A deployment fixes five things: the model name, the model version, the capacity type, the content filtering and the rate limiting. [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints, published 2026-07-31, accessed 2026-12-24]

**Deployment types.** Microsoft documents nine deployment types. [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types, published 2026-08-06, accessed 2026-12-24]

- **Pay-per-token:** Global Standard, Data Zone Standard and Standard.
- **Provisioned:** Global Provisioned, Data Zone Provisioned and Regional Provisioned.
- **Batch:** Global Batch and Data Zone Batch. Batch costs 50% less than Global Standard and targets a 24-hour turnaround.
- **Developer:** for fine-tuned model evaluation only. It has no SLA and is deleted after 24 hours.

**Where models come from.** Models "sold by Azure" include all Azure OpenAI models. They are billed through the customer's Azure subscription and covered by Azure SLAs. The catalogue's second category is "Foundry Models from partners and community". [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-24]

**Model calls in the SDK.**

- **Install:** `pip install "azure-ai-projects>=2.3.0" "openai>=3.0.0"`. The samples require Python 3.10 or later. [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview, published 2026-10-06, accessed 2026-12-24]
- **Call pattern:**
  1. Create an `AIProjectClient(endpoint=..., credential=DefaultAzureCredential())`.
  2. Call `project.get_openai_client()`.
  3. Call `openai.responses.create(model=..., input=...)`.
  4. Read `response.output_text`.
- **API used:** the client targets the Responses API on the project endpoint. Chat Completions is also available for models sold by Azure. [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview, published 2026-10-06, accessed 2026-12-24]
- **Latest version:** `azure-ai-projects` **2.12.1, released 2026-12-16**. Its `get_openai_client()` returns a client for Responses, Conversations, Evaluations, Files and Fine-Tuning. The PyPI example chains turns with `previous_response_id`. [source: https://pypi.org/project/azure-ai-projects/, published 2026-12-16, accessed 2026-12-24]
- **OpenAI v1 route:** `https://<resource-name>.openai.azure.com/openai/v1/`. The deployment name goes in `model`. The route "uses implicit versioning, so you don't pass an `api-version`". [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints, published 2026-07-31, accessed 2026-12-24]

**Teaching point.** The `model` argument is the **deployment name**, which is not necessarily the model's catalogue name. This is an inference from Microsoft's definition of a deployment.

### 4.3 How token usage is reported

**Per response.** Every Responses API response carries a `usage` object with these fields:

- `input_tokens`
- `input_tokens_details.cached_tokens`
- `output_tokens`
- `output_tokens_details.reasoning_tokens`
- `total_tokens`

Microsoft's example shows 75 input tokens and 1,186 output tokens, of which 1,024 are reasoning tokens, for a total of 1,261. In Chat Completions, reasoning tokens appear under `completion_tokens_details.reasoning_tokens`. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24] The other Chat Completions usage field names were not confirmed on a dated page (section 9).

**Known caveat for some models.** For some Foundry Models, such as DeepSeek-R1-0528, the reasoning token count "currently reports `0` even when summary text is present". Microsoft says not to rely on that count for billing. The caveat does not apply to Azure OpenAI. [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/model-inference-to-openai-migration, published 2026-06-04, accessed 2026-12-24] This page has a date conflict, recorded in section 9.

**Per deployment.** Azure Monitor tracks token counts per deployment. [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/monitor-models, published 2026-09-08, accessed 2026-12-24]

- **Metrics:** Input Tokens, Output Tokens and Total Tokens.
- **Dimensions:** by deployment, model and region, among others.
- **Where to see them:** in the Foundry portal under My assets > Models + endpoints > the deployment > Metrics tab. In Azure Monitor, use the **Models** metric category.

Foundry dashboards in Application Insights track "token consumption, latency, error rates, and quality scores". [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/observability, published 2026-10-15, accessed 2026-12-24]

**Quota.** Quota is expressed in tokens per minute (TPM) and requests per minute (RPM). For example, gpt-4.1 Global Standard at Tier 1 allows 1,000 RPM and 1,000,000 TPM. Requests can return 429 errors "even when token usage metrics appear below quota". [source: https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits, published 2026-08-20, accessed 2026-12-24]

### 4.4 Reasoning parameters and sampling

All of the following come from one page. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]

- **`reasoning_effort`** takes the values `none`, `low`, `medium`, `high`, `xhigh` and `max`.
  - `gpt-6.3-astra` does not support `none`.
  - `o1-mini` does not support `reasoning_effort` at all.
  - The default is `medium` for `gpt-6-sol`, `gpt-6-luna` and `gpt-6.1-sol`.
- **Output caps.** Use `max_output_tokens` (Responses) or `max_completion_tokens` (Chat Completions), not `max_tokens`. Both caps "cover reasoning tokens, visible output tokens, and formatting tokens".
- **Unsupported parameters.** "Reasoning models other than GPT-6 Astra don't support" `temperature`, `top_p`, `logprobs` and several other parameters. The page's own feature table contradicts this for the GPT-6 models (section 9).
- **Reasoning summaries** are "not guaranteed to be generated for every step/request". Extracting raw reasoning by other means "may violate the Acceptable Use Policy".

**The `seed` parameter** could not be verified. The reproducible-output page failed to load.

### 4.5 Evaluators and tracing (concept names only)

**Built-in evaluators.** [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/built-in-evaluators, published 2026-09-09, accessed 2026-12-24]

| Group | Not marked preview | Marked "(preview)" |
|---|---|---|
| General | Coherence, Fluency | — |
| Textual similarity | Similarity, F1 Score, BLEU, GLEU, ROUGE, METEOR | — |
| RAG | Retrieval, Document Retrieval, Groundedness, Relevance | Groundedness Pro, Response Completeness |
| Agent | Tool Call Accuracy, Tool Selection, Tool Input Accuracy, Tool Output Utilization, Tool Call Success, Task Navigation Efficiency | Task Adherence, Task Completion, Intent Resolution, Customer Satisfaction, Quality Grader, Output Quality, Tool Use Quality |

The page marks preview items but never uses the word "GA". So "not marked preview" should not be read as "generally available".

**Tracing.** Tracing is "Built on OpenTelemetry standards and integrated with Azure Monitor Application Insights". It supports LangChain, LangGraph, the OpenAI Agents SDK and the Microsoft Agent Framework. [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/observability, published 2026-10-15, accessed 2026-12-24]

**Mapping to LO8.** Groundedness is a Foundry analogue of a precision-style hallucination check. Response Completeness is an analogue of recall against a gold answer. These mappings are the researchers', not Microsoft's.

### 4.6 Foundry Agent Service (for LO2/LO3 context)

**API change.** Agents moved from the "Assistants API (Agents v0.5/v1)" to the "Responses API (Agents v2)". [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-24]

**What the service offers.** [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]

- **Calling without an agent resource.** The Responses API can be called directly with no agent resource; Microsoft calls this an "ephemeral agent".
- **Built-in tools:** web search, file search, code interpreter and memory.
- **Status:** voice agents and A2A v1.0 are generally available. A2A v0.3, the Microsoft Copilot harness and the agent optimizer are in preview.
- **Service GA date:** no GA date is stated for the service as a whole.

### 4.7 Deprecations, retirements and renamings to call out

**Prompt flow retires on 20 April 2027.** It retires in both Microsoft Foundry and Azure Machine Learning. Microsoft says it is "no longer recommended for new development", and existing applications should migrate to Microsoft Agent Framework before that date. Its container images "are no longer receiving updates, including security and package updates". [source: https://learn.microsoft.com/en-us/azure/machine-learning/overview-what-is-azure-machine-learning, published 2026-09-04, accessed 2026-12-24] *Do not teach prompt flow in Week 1.*

**Azure AI Inference SDK: described as retired, with caveats.**

- **The claim.** Microsoft Learn calls it "the now-retired Azure AI Inference SDK" and gives migration steps to the OpenAI SDK, including the new `/openai/v1/` endpoint and the `https://ai.azure.com/.default` credential scope. [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/model-inference-to-openai-migration, published 2026-06-04, accessed 2026-12-24]
- **Caveat 1: no date.** No retirement date is given.
- **Caveat 2: the page date is outside the window.** The visible "Last updated" date, 2026-06-11, falls before the product window; only the metadata date, 2026-10-19, falls inside it.
- **Caveat 3: PyPI disagrees.** PyPI still lists `azure-ai-inference` 1.0.0b9 (2025-02-15), with no deprecation banner. [source: https://pypi.org/project/azure-ai-inference/, published 2025-02-15, accessed 2026-12-24]
- **Corroboration.** The "What is Microsoft Foundry?" page lists `azure-ai-inference` only in its "old SDK" row. [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-24]
- *Treat it as "retired per Microsoft Learn; date unconfirmed", and do not teach it.*

**Model retirements.** [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/model-lifecycle-retirement, published 2026-11-18, accessed 2026-12-24]

| Model | Status and date | Note |
|---|---|---|
| gpt-4o 2024-05-13 | Retires 2027-01-14 | Global and Data Zone Standard deployments auto-upgrade to gpt-5.1. |
| gpt-4o 2024-08-06 and 2024-11-20 | Retire 2027-04-14 | — |
| gpt-4.1, gpt-4.1-mini, gpt-4.1-nano | Deprecated; retire 2027-04-14 | — |
| o1, o3, o3-mini, o4-mini | Deprecated; retirement date 2026-11-19 | Already past as of the research date. |

The page attaches footnote markers to some dates, so confirm them on the live page. *Do not hard-code model names in lessons.* Have learners choose a current model from the catalogue and put the deployment name in configuration.

**Claude in Microsoft Foundry.** Microsoft announced general availability on 2026-06-29 (blog post updated 2026-08-13). [source: https://azure.microsoft.com/en-us/blog/claude-in-microsoft-foundry-is-now-generally-available/, published 2026-06-29, accessed 2026-12-24]

- **Where it runs:** inference runs in Azure in Global and US data zones.
- **How it is reached:** through the Messages API and Foundry Agent Service.
- **Billing:** usage is billed as Claude Consumption Units.
- **Operator:** Anthropic operates the inference and is the data processor and SLA provider.

**Prices.** Azure per-token prices could not be retrieved, so section 3.1.6 uses OpenAI and Anthropic list prices only to illustrate the arithmetic.

- **OpenAI pricing page.** It is undated but carries notes dated 2026-07-30 and 2026-12-15. [source: https://developers.openai.com/api/docs/pricing, published undated, accessed 2026-12-24]
- **Anthropic pricing page.** It is undated, but it lists the current Claude 5.x models. [source: https://platform.claude.com/docs/en/about-claude/pricing, published undated, accessed 2026-12-24]

## 5. Practitioner and industry evidence

Each item separates **what is documented** from the **lesson drawn**. The evidence window starts on 2025-12-24. Older items carry a justification.

| Item | Date and window | Documented | Lesson drawn (for teaching) |
|---|---|---|---|
| FCA/FOS claims-handling report (news page) [source: https://www.fca.org.uk/news/news-stories/insurance-firms-called-improve-claims-handling, published 2026-11-19, accessed 2026-12-24] | 2026-11-19, in window | Insurers are asked to handle claims "promptly, clearly and fairly", "keep claims moving" and give "clear and timely updates". 79% of claimants are satisfied. 6 Consumer Duty investigations are open, 3 of them involving possible poor claims handling. | A real regulatory backdrop for the illustrative insurer's Context and Success criteria. The page does not name causes of delay. |
| Vectara Hallucination Leaderboard [source: https://github.com/vectara/hallucination-leaderboard, published undated, accessed 2026-12-24] | Updated 2026-10-22, in window | Grounded-summary hallucination rates: lowest about 1.8–3.7%; frontier models about 7–13.6%; size does not predict the rate. | Even when told to use only the document, models add unsupported content. Evaluate before sharing. This is a vendor-run benchmark that uses its own judge. |
| OpenAI GPT-5.5 System Card [source: https://deploymentsafety.openai.com/gpt-5-5, published 2026-04-23, accessed 2026-12-24] | 2026-04-23, in window | Claims are 23% more likely to be correct, yet responses contain errors only 3% less often, because the model makes more claims. The evaluation set is non-representative. | Say whether a figure is per claim or per response. Even labs report on non-representative samples. |
| Husain & Shankar, Evals FAQ [source: https://hamel.dev/blog/posts/evals-faq/, published 2026-09-18, accessed 2026-12-24] | 2026-09-18, in window | Practitioner guidance: about 30+ traces for error analysis, about 100 traces to start, binary labels, judge validation with 50/50 examples and splits. | A concrete recipe for building the gold set. |
| Ambig-SWE [source: https://arxiv.org/html/2502.13069v3, published 2026-02-21, accessed 2026-12-24] | v3 2026-02-21, in window | Interaction gives up to 74% improvement. Models "almost never interact" unless prompted. | Write "when to ask" into Success. |
| Yang et al., underspecification [source: https://arxiv.org/html/2505.13360v2, published 2025-10-07, accessed 2026-12-24] | v2 2025-10-07. Justification: the source research, also listed in ACL Findings 2026 | Under-specified prompts are 2× as likely to regress. Performance can drop 19% with more requirements. | Use a few checkable criteria rather than exhaustive specifications. Monitor prompts across model changes. |
| Cursor case, reported by OpenAI [source: https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide, published undated, accessed 2026-12-24] | Undated, archived. Justification: the only documented case in the notes that traces agent misbehaviour to one prompt line | Cursor softened a "maximize context" instruction after GPT-5 over-called search tools. | Diagnose agent behaviour back to specific GCS lines. |
| Gartner prediction [source: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027, published 2025-06-25, accessed 2026-12-24] | 2025-06-25, **outside the window**. Justification: the only analyst statement on over-building in the notes | A *prediction* that over 40% of agentic AI projects will be cancelled by the end of 2027, based on a January 2025 poll of 3,412 webinar attendees. | A caution against over-engineering. It is not evidence of failure rates. |
| Magesh et al., legal RAG tools [source: https://arxiv.org/abs/2405.20362, published 2024-05-30, accessed 2026-12-24] | 2024, outside the window. Justification: no newer peer-reviewed audit of commercial products was found | Hallucination rates of 17–33% despite "hallucination-free" marketing. | Grounding and citations reduce risk but do not remove it. |
| MAST failure taxonomy [source: https://arxiv.org/html/2503.13657v3, published 2025-10-26, accessed 2026-12-24] | v3 2025-10-26, outside the window. Justification: the first empirical taxonomy | Step repetition 15.7%, termination unawareness 12.4%, and other modes across 1,600+ traces. | Set turn and budget limits and add verification steps. |

**Incident reports.** The researchers **found no agent incident reports published on or after 2025-12-24**. The heading is kept so the gap is visible; see section 10.

**FDE role descriptions.** The role sources (Orosz 2025, a16z 2025) are covered in 3.7.1. Hiring and salary content was excluded.

## 6. Hands-on and mentored-session notes

This section gives only the facts that the concepts depend on. The exercises themselves are taught elsewhere in the unit.

**Foundry models hands-on.**

- **Projects, deployments and calls.** Learners create or open a Foundry project in the new portal and call a model by its **deployment name** through `azure-ai-projects` 2.x and `get_openai_client()`. The call uses the Responses API (section 4.2). Do not use `azure-ai-inference`, prompt flow or hub-based projects (section 4.7).
- **Client documents in the prompt.** Including the annual report, process notes and complaint summaries in the prompt connects to three earlier topics:
  - **Window size (3.1.3).** The documents use up the context window. Reserve room for output and reasoning; Microsoft suggests at least 25,000 tokens while exploring a workload.
  - **Position effects (3.1.3).** Key facts placed in the middle of long input are recalled worst, so put the most important material first or last.
  - **Caching (3.1.6).** Put stable documents first and the variable question last, so that cached prefixes apply. Azure caching needs the first 1,024 tokens to be identical.
- **Plain vs GCS prompt on the same model.** This exercise demonstrates 3.5.4, using the before/after rewrite. Because outputs are non-deterministic (3.1.5), compare each prompt over several runs, not one run each. If the deployment is a reasoning model, temperature may not be settable at all (section 4.4).
- **Token tracking per run.** Log `response.usage` for each call: input, cached, output, reasoning and total tokens (section 4.3). Use Azure Monitor's per-deployment metrics for aggregate views. Reasoning tokens count inside output tokens and are billed as output.

**Evaluating outputs hands-on.**

- **Gold sets: purpose and design.** See 3.8.2: an expert reference, broken into atomic facts.
- **Scoring labels.** The labels are correct, wrong, made up and not found, and they map onto the sourced categories in 3.8.3 and 3.8.5:
  - "Wrong" is a factual contradiction.
  - "Made up" is a fabrication or an unverifiable claim.
  - "Not found" is a gold fact missing from the answer.

  Add a rule for facts that are correct but not in the gold set, and report which precision convention you used.
- **Precision and recall.** Use the worked example in 3.8.3.
- **Pass marks.** Acceptable and unacceptable thresholds are the program's own decision. For comparison, Foundry's evaluators default to a pass threshold of 3 on a 1–5 scale (section 3.8.3). No source sets a pass mark for fact-level precision or recall. A rationale for weighting precision more heavily in insurance appears in 3.8.3 and 3.8.7.
- **Hallucination checks.** See 3.8.6 and 3.8.7.

**Mentored session: the insurer COO (illustrative case; real regulatory backdrop).**

- **Discovery interview.** The mentor plays the COO. Use the question bank in 3.7.3. Separate the symptom ("too slow") from candidate root causes, using several methods rather than a single Five Whys chain (3.7.2).
- **Findings to GCS.** Turn the findings into a GCS prompt using the mapping table in 3.7.4. Send it to a Foundry model with the insurer's documents included.
- **Measuring the answers.** Score them against a gold set that covers a *sample* of the documents (3.8.3). Then state explicitly what the gold set does not cover (3.8.4), and run the out-of-gold checks before anything enters the Discovery Brief (3.8.6–3.8.7).
- **Deliverable connections.** The Discovery Brief has three parts, each tied to earlier topics:

  | Discovery Brief part | Built from |
  |---|---|
  | Evidence-backed problem hypothesis | 3.7.2 and 3.7.4 |
  | Verified client research document | 3.8.3 and 3.8.7 |
  | Open questions for the next phase of discovery | 3.7.5: use the model to find GCS gaps |

  The FCA's November 2026 expectations are real, citable context for this deliverable (section 5).

## 7. Source ledger

These conventions apply to every row:

- **Accessed date.** All sources were accessed on 2026-12-24. Where the fetch tool returned a stored copy, the copy's date is shown in brackets.
- **Published and last updated dates.** For Microsoft Learn pages, "Published" is the page's `ms.date` metadata. "Last updated" is the visible footer date, or the `updated_at` metadata where that differs.
- **Source types.** Every row is one of four types: official, peer-reviewed, practitioner, or other (preprint, vendor benchmark or analyst release).

| # | URL | Title | Publisher | Type | Published | Last updated | Accessed | Claims supported |
|---|---|---|---|---|---|---|---|---|
| 1 | https://openai.com/index/why-language-models-hallucinate/ | Why language models hallucinate | OpenAI | official (vendor research) | 2025-09-05 | undated | 2026-12-24 (copy 2026-12-21) | 1.1 mechanism, SimpleQA figures; 8.1, 8.3, 8.4, 8.5, 8.7 |
| 2 | https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them | What are tokens and how to count them | OpenAI Help Center | official | undated | undated | 2026-12-24 (copy date unknown) | 1.2 token definition, rules of thumb, non-English cost |
| 3 | https://platform.claude.com/docs/en/about-claude/pricing | Pricing | Anthropic | official | undated | undated (lists current Claude 5.x) | 2026-12-24 (live) | 1.2 tokenizer +30%; 1.3 1M window; 1.6 prices, caching, batch |
| 4 | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning (also served at /azure/ai-foundry/openai/how-to/reasoning) | Azure OpenAI reasoning models – GPT-6 Astra and GPT-5 | Microsoft Learn | official | 2026-12-15 | 2026-12-15 | 2026-12-24 (copy 2026-12-18) | 1.2 usage example; 1.3 reasoning tokens in window; 1.4 effort values; 1.5 unsupported parameters; 1.6 billed as output; 4.3, 4.4 |
| 5 | https://developers.openai.com/api/docs/guides/conversation-state | Conversation state | OpenAI | official | undated | undated | 2026-12-24 (copy 2026-12-19) | 1.3 definition, statelessness; 1.6 re-billing |
| 6 | https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking | Adaptive thinking | Anthropic | official | undated | undated (lists Claude 5.x) | 2026-12-24 (live) | 1.3, 1.4, 1.5, 1.6 |
| 7 | https://arxiv.org/abs/2307.03172 | Lost in the Middle (Liu et al.) | arXiv / TACL | peer-reviewed | 2023-07-06 | 2023-11-20 (v3) | 2026-12-24 (copy 2026-12-09) | 1.3 position effect |
| 8 | https://www.trychroma.com/research/context-rot | Context Rot (Hong, Troynikov, Huber) | Chroma | practitioner (technical report) | 2025-07-14 | undated | 2026-12-24 (copy 2026-12-24) | 1.3 degradation findings |
| 9 | https://platform.claude.com/docs/en/build-with-claude/extended-thinking | Extended thinking | Anthropic | official | undated | undated | 2026-12-24 (live) | 1.4 deprecation of budget_tokens |
| 10 | https://arxiv.org/abs/2505.09388 | Qwen3 Technical Report (Yang et al.) | arXiv | other (preprint) | 2025-05-14 | v1 only | 2026-12-24 (copy 2026-10-13) | 1.4 hybrid modes |
| 11 | https://arxiv.org/abs/2412.21187 | Do NOT Think That Much for 2+3=? (Chen et al.) | arXiv | other (preprint) | 2024-12-30 | 2025-02-01 (v2) | 2026-12-24 (copy 2026-11-06) | 1.4 overthinking |
| 12 | https://arxiv.org/abs/2507.14417 | Inverse Scaling in Test-Time Compute (Gema et al.) | arXiv | other (preprint) | 2025-07-19 | 2025-12-15 (v2) | 2026-12-24 (copy 2026-10-07) | 1.4 inverse scaling |
| 13 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ | Defeating Nondeterminism in LLM Inference (Horace He et al.) | Thinking Machines Lab | practitioner | 2025-09-10 | undated | 2026-12-24 (copy 2026-12-23) | 1.5 mechanism, experiment |
| 14 | https://developers.openai.com/api/docs/guides/latency-optimization | Latency optimization | OpenAI | official | undated | undated | 2026-12-24 (copy 2026-12-19) | 1.6 latency principles, TTFT |
| 15 | https://developers.openai.com/api/docs/pricing | Pricing | OpenAI | official | undated | undated (notes dated 2026-07-30, 2026-12-15) | 2026-12-24 (live) | 1.6 prices, long-context rule, batch, regional uplift |
| 16 | https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/ | Azure OpenAI Service pricing | Microsoft Azure | official | undated | undated (price cells not rendered) | 2026-12-24 (live) | 1.6 Batch 50%/24h; Azure prices unavailable |
| 17 | https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/prompt-caching | Prompt caching with Azure OpenAI in Microsoft Foundry Models | Microsoft Learn | official | 2026-09-09 | 2026-11-06 | 2026-12-24 (copy 2026-12-20) | 1.6 caching rules; 6 |
| 18 | https://platform.claude.com/docs/en/about-claude/models/overview | Models overview | Anthropic | official | undated | undated (lists Opus 5.6) | 2026-12-24 (live) | 2.1 knowledge cutoffs |
| 19 | https://code.claude.com/docs/en/agent-sdk/agent-loop | How the agent loop works | Anthropic (Claude Agent SDK) | official | undated | undated (references Claude Code v2.1.217) | 2026-12-24 (live) | 2.1–2.4; 3.1–3.5 |
| 20 | https://developers.openai.com/api/docs/guides/function-calling | Function calling | OpenAI | official | undated | undated (mentions GPT-6 Astra) | 2026-12-24 (copy 2026-12-20; 100k of 184k characters read) | 2.1, 2.3 |
| 21 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview | Tool use overview | Anthropic | official | undated | undated | 2026-12-24 (live) | 2.1, 2.3, 3.2 |
| 22 | https://learn.microsoft.com/en-us/azure/foundry/agents/overview | What is Microsoft Foundry Agent Service? | Microsoft Learn | official | 2026-12-11 | 2026-12-11 (updated_at 2026-12-18) | 2026-12-24 (copy 2026-12-20) | 2.1–2.4, 3.1, 3.5; 4.1, 4.6 |
| 23 | https://simonwillison.net/2025/Sep/18/agents/ | I think "agent" may finally have a widely enough agreed upon definition… | Simon Willison | practitioner | 2025-09-18 | undated | 2026-12-24 | 2.2, 2.4 |
| 24 | https://www.anthropic.com/engineering/building-effective-agents | Building effective agents | Anthropic | official (engineering blog) | 2024-12-19 | later modification noted, date not captured | 2026-12-24 (copy 2026-12-23) | 2.2, 2.5, 3.1, 3.3, 3.4; 6.1–6.4 |
| 25 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Effective context engineering for AI agents | Anthropic | official (engineering blog) | 2025-09-29 | undated | 2026-12-24 | 2.2, 2.4, 3.4 |
| 26 | https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents | Introduction to Agents (smolagents) | Hugging Face | official (open-source docs) | undated | undated (v1.26.0 selector) | 2026-12-24 (copy 2026-12-11) | 2.2, 2.5 |
| 27 | https://openai.github.io/openai-agents-python/running_agents/ | Running agents (OpenAI Agents SDK) | OpenAI | official | undated | undated | 2026-12-24 (copy 2026-12-23) | 2.3, 3.1, 3.2, 3.3 |
| 28 | https://arxiv.org/abs/2506.12469 | Levels of Autonomy for AI Agents (Feng, McDonald, Zhang) | arXiv | other (preprint) | 2025-06-14 | 2025-07-28 (v2) | 2026-12-24 (copy 2026-10-07) | 2.5 |
| 29 | https://arxiv.org/abs/2503.13657 and https://arxiv.org/html/2503.13657v3 | Why Do Multi-Agent LLM Systems Fail? (Cemri et al.) | arXiv | other (preprint) | 2025-03-17 | 2025-10-26 (v3) | 2026-12-24 (copies 2026-12-21, 2026-11-25) | 3.4 MAST; 5 |
| 30 | https://arxiv.org/abs/2505.02709 | Evaluating Goal Drift in Language Model Agents (Arike et al.) | arXiv | other (preprint) | 2025-05-05 | v1 only | 2026-12-24 (copy 2026-10-30) | 3.4 goal drift |
| 31 | https://swe-agent.com/latest/usage/trajectories/ | Trajectories (SWE-agent docs) | SWE-agent project | official (open-source docs) | undated | undated | 2026-12-24 (live) | 3.5 |
| 32 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | Prompting best practices | Anthropic | official | undated | undated (links model guides released after June 2026) | 2026-12-24 (live) | 4.1–4.4; 5.1–5.5 |
| 33 | https://platform.claude.com/docs/en/test-and-evaluate/define-success | Define your success criteria | Anthropic | official | undated | undated (currency not confirmed; truncated) | 2026-12-24 (live) | 5.3, 5.5 |
| 34 | https://developers.openai.com/api/docs/guides/reasoning-best-practices (and .md variant) | Reasoning best practices | OpenAI | official | undated | undated | 2026-12-24 (copies 2026-12-08, 2026-12-20) | 4.2, 4.3, 5.1, 5.3 |
| 35 | https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide | GPT-5 prompting guide | OpenAI Cookbook | official (archived) | undated | undated (archived) | 2026-12-24 (copy 2026-12-12) | 4.4, 5.3, 5.5; 5 (Cursor) |
| 36 | https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide | GPT-5.2 Prompting Guide | OpenAI Cookbook | official (archived) | 2025-12-11 | undated (archived) | 2026-12-24 (copy 2026-12-19) | 4.2, 4.4, 5.3, 5.4 |
| 37 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | Prompt engineering techniques | Microsoft Learn | official | 2026-05-13 | 2026-05-13 | 2026-12-24 (copy 2026-12-14) | 4.2, 4.4, 5.2 (durable principles only) |
| 38 | https://ai.google.dev/gemini-api/docs/prompting-strategies | Prompt design strategies | Google | official | undated | 2026-10-13 | 2026-12-24 (copy 2026-11-02) | 4.2, 5.1, 5.2, 5.5 |
| 39 | https://www.latent.space/p/o1-skill-issue | o1 isn't a chat model (and that's the point) (Ben Hylak) | Latent Space | practitioner | 2025-01-11 | undated | 2026-12-24 | 4.1–4.3; LO5 intro; 5.1, 5.2 |
| 40 | https://arxiv.org/html/2505.13360v2 | What Prompts Don't Say (Yang et al.) | arXiv; listed in ACL Findings 2026 | peer-reviewed (per ACL anthology listing, not opened) | 2025-10-07 (v2; v1 May 2025) | 2025-10-07 | 2026-12-24 (copy 2026-11-04) | 4.2, 4.4, 5.5; 5 |
| 41 | https://arxiv.org/html/2502.13069v3 | Ambig-SWE (Vijayvargiya et al.) | arXiv | other (preprint) | 2026-02-21 (v3; v1 Feb 2025) | 2026-02-21 | 2026-12-24 (copy 2026-12-19) | 4.1, 4.4; 5 |
| 42 | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf | A practical guide to building agents | OpenAI | official | undated | undated | 2026-12-24 (copy 2026-12-23) | 6.1, 6.3, 7.4 |
| 43 | https://learn.microsoft.com/azure/cloud-adoption-framework/ai-agents/business-strategy-plan | Business plan for AI agents (Cloud Adoption Framework) | Microsoft Learn | official | 2026-02-13 | conflicting: 2026-06-02 (metadata) vs 2026-04-10 (footer) | 2026-12-24 (copy 2026-10-31) | 6.1–6.3 |
| 44 | https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 | Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027 | Gartner | other (analyst press release) | 2025-06-25 | undated | 2026-12-24 | 6.4; 5 |
| 45 | https://www.fca.org.uk/news/news-stories/insurance-firms-called-improve-claims-handling | Insurance firms called on to improve claims handling | UK Financial Conduct Authority | official (regulator) | 2026-11-19 (metadata 2026-11-18) | 2026-11-19 | 2026-12-24 (copy 2026-12-23) | 7.4; 5; 6 |
| 46 | https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full | The problem with '5 whys' (Card) | BMJ Quality & Safety | peer-reviewed | 2016-09-02 (issue 2017) | undated | 2026-12-24 | 7.2 |
| 47 | https://psnet.ahrq.gov/issue/problem-5-whys | PSNet summary: The problem with '5 whys' | AHRQ PSNet | official | undated | undated | 2026-12-24 (copy 2026-12-23) | 7.2 |
| 48 | https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers | What are Forward Deployed Engineers… (Orosz) | The Pragmatic Engineer | practitioner | 2025-08-12 | page says made free Nov 2026 | 2026-12-24 (copy 2026-12-23) | 7.1 |
| 49 | https://a16z.com/services-led-growth/ (read via mirror https://insight-a16z.pages.dev/articles/trading-margin-for-moat-why-the-forward-deployed-engineer-is-the-hottest-job-in-startups) | Trading Margin for Moat… | a16z | practitioner (VC essay) | 2025-06-04 (from mirror) | undated | 2026-12-24 (copy 2026-12-23) | 7.1 |
| 50 | https://arxiv.org/abs/2507.02564 | LLMREI (Korn, Gorsch, Vogelsang) | arXiv | other (preprint) | 2025-07-03 | v1 | 2026-12-24 (copy 2026-10-07) | 7.3, 7.5 |
| 51 | https://arxiv.org/abs/2401.12954 | Meta-Prompting (Suzgun & Kalai) | arXiv | other (preprint) | 2024-01-23 | v1 | 2026-12-24 (copy 2026-10-07) | 7.5 |
| 52 | https://github.com/vectara/hallucination-leaderboard | Hallucination Leaderboard | Vectara | other (vendor-run benchmark) | undated | 2026-10-22 | 2026-12-24 (copy 2026-11-10) | 8.1; 5 |
| 53 | https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-evaluators/rag-evaluators | Retrieval-Augmented Generation (RAG) evaluators | Microsoft Learn | official | undated | conflicting: 2026-06-02 (footer) vs 2026-11-24 (metadata) | 2026-12-24 (copy 2026-12-01) | 8.3, 8.6, 8.7 |
| 54 | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | Reduce hallucinations | Anthropic | official | undated | undated | 2026-12-24 (live) | 8.6, 8.7 |
| 55 | https://deploymentsafety.openai.com/gpt-5-5 | GPT-5.5 System Card | OpenAI | official | 2026-04-23 | 2026-04-24; corrected 2026-08-19 | 2026-12-24 (copy 2026-12-20) | 8.1, 8.3, 8.4; 5 |
| 56 | https://hamel.dev/blog/posts/evals-faq/ | AI Evals: Everything You Need to Know (Husain & Shankar) | hamel.dev | practitioner | 2026-09-18 | 2026-11-28 | 2026-12-24 (copy 2026-12-24) | 8.2, 8.4, 8.6; 5 |
| 57 | https://arxiv.org/abs/2403.18802 | Long-form factuality in large language models (Wei et al.) | arXiv | other (preprint; venue not confirmed) | 2024-03-27 | 2024-11-07 (v4) | 2026-12-24 (copy 2026-10-07) | 8.2, 8.3, 8.6 |
| 58 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | AI RMF: Generative AI Profile (NIST AI 600-1) | NIST | official (standards body) | 2024-07 (day not shown; ERB approval 2024-07-25) | undated | 2026-12-24 (copy 2026-12-23) | 8.2, 8.4, 8.5, 8.7 |
| 59 | https://arxiv.org/abs/2405.20362 | Hallucination-Free? (Magesh et al.) | arXiv | other (preprint; journal version not confirmed) | 2024-05-30 | v1 only | 2026-12-24 (copy 2026-12-02) | 8.1, 8.6, 8.7; 5 |
| 60 | https://arxiv.org/abs/2305.14251 | FActScore (Min et al.) | arXiv / EMNLP 2023 | peer-reviewed | 2023-05-23 | 2023-10-11 (v2) | 2026-12-24 (copy 2026-11-01) | 8.1, 8.2, 8.3 |
| 61 | https://arxiv.org/abs/2306.05685 | Judging LLM-as-a-Judge (Zheng et al.) | arXiv / NeurIPS 2023 Datasets & Benchmarks | peer-reviewed | 2023-06-09 | 2023-12-24 (v4) | 2026-12-24 (copy 2026-12-11) | 8.6 |
| 62 | https://arxiv.org/abs/2311.05232 and https://arxiv.org/html/2311.05232v2 | A Survey on Hallucination in LLMs (Huang et al.) | arXiv / ACM TOIS | peer-reviewed | 2023-11-09 | 2024-11-19 (v2) | 2026-12-24 (copies 2026-10-12, 2026-11-28) | 8.5 |
| 63 | https://arxiv.org/abs/2303.08896 | SelfCheckGPT (Manakul, Liusie, Gales) | arXiv | other (preprint as shown) | 2023-03-15 | 2023-10-11 (v3) | 2026-12-24 (copy 2026-10-07) | 8.6 |
| 64 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11186750 | Detecting hallucinations… using semantic entropy (Farquhar et al.) | Nature (PMC copy) | peer-reviewed | 2024-06-19 | undated | 2026-12-24 (copy 2026-12-03) | 8.5, 8.6 |
| 65 | https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry | What is Microsoft Foundry? | Microsoft Learn | official | 2026-08-13 | 2026-09-24 | 2026-12-24 (copy 2026-12-24) | 4.1, 4.2, 4.6, 4.7 |
| 66 | https://pypi.org/project/azure-ai-projects/ | azure-ai-projects | PyPI / Microsoft | official | 2026-12-16 (v2.12.1) | 2026-12-16 | 2026-12-24 (copy 2026-12-22) | 4.2 |
| 67 | https://pypi.org/project/azure-ai-inference/ | azure-ai-inference | PyPI / Microsoft | official | 2025-02-15 (1.0.0b9) | 2025-02-15 | 2026-12-24 (copy 2026-10-19) | 4.7 (conflict evidence) |
| 68 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types | Understanding deployment types in Microsoft Foundry Models | Microsoft Learn | official | 2026-08-06 | 2026-08-12 | 2026-12-24 (copy 2026-12-20) | 4.2 |
| 69 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure | Foundry Models sold by Azure | Microsoft Learn | official | 2026-09-21 | 2026-12-16 (updated_at) | 2026-12-24 (copy 2026-12-21) | 4.1, 4.2 |
| 70 | https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview | Get started with Microsoft Foundry SDKs and endpoints | Microsoft Learn | official | 2026-10-06 | 2026-10-19 | 2026-12-24 (copy 2026-12-19) | 4.1, 4.2 |
| 71 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints | Endpoints for Microsoft Foundry Models | Microsoft Learn | official | 2026-07-31 | 2026-08-01 (footer); 2026-10-19 (updated_at) | 2026-12-24 (copy 2026-12-12) | 4.2 |
| 72 | https://azure.microsoft.com/en-us/blog/claude-in-microsoft-foundry-is-now-generally-available/ | Claude in Microsoft Foundry is now generally available (Steve Sweetman) | Microsoft Azure Blog | official | 2026-06-29 | 2026-08-13 | 2026-12-24 (copy 2026-12-23) | 4.7 |
| 73 | https://learn.microsoft.com/en-us/azure/foundry/concepts/model-lifecycle-retirement | Model retirement schedule – Microsoft Foundry | Microsoft Learn | official | 2026-11-18 | 2026-12-16 | 2026-12-24 (copy 2026-12-23) | 4.7 |
| 74 | https://learn.microsoft.com/en-us/azure/foundry/concepts/observability | Observability in generative AI | Microsoft Learn | official | 2026-10-15 | 2026-10-17 | 2026-12-24 (copy 2026-12-08) | 4.3, 4.5 |
| 75 | https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits | Azure OpenAI in Microsoft Foundry Models quotas and limits | Microsoft Learn | official | 2026-08-20 | 2026-08-20 | 2026-12-24 (copy 2026-12-17) | 4.1, 4.3 |
| 76 | https://learn.microsoft.com/en-us/azure/foundry/concepts/built-in-evaluators | Built-in evaluators reference | Microsoft Learn | official | 2026-09-09 | 2026-11-17 | 2026-12-24 (copy 2026-12-20) | 4.5; corroborates source 53's evaluator names and preview flags |
| 77 | https://learn.microsoft.com/en-us/azure/machine-learning/overview-what-is-azure-machine-learning | What is Azure Machine Learning? | Microsoft Learn | official | 2026-09-04 | 2026-09-09 | 2026-12-24 | 4.1 name; 4.7 prompt flow retirement |
| 78 | https://learn.microsoft.com/en-us/azure/foundry/how-to/model-inference-to-openai-migration | Migrate from Azure AI Inference SDK to OpenAI SDK | Microsoft Learn | official | 2026-06-04 | 2026-06-11 (footer) vs 2026-10-19 (metadata) | 2026-12-24 (copy 2026-10-31) | 4.3 caveat; 4.7 "now-retired" |
| 79 | https://learn.microsoft.com/en-us/azure/foundry/openai/reference-preview-latest | Azure OpenAI image, audio, and video REST API reference (v1 preview) | Microsoft Learn | official | 2026-05-19 | 2026-06-24 | 2026-12-24 (copy 2026-12-18) | Read but supports no claim: it covers image, audio and video only, so the Chat Completions usage schema was left unverified (section 9) |
| 80 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/monitor-models | Monitor model deployments in Microsoft Foundry Models | Microsoft Learn | official | 2026-09-08 | 2026-09-08; 2026-10-19 (updated_at) | 2026-12-24 (copy 2026-11-17) | 4.3 |

## 8. Claim verification matrix

**How to read this matrix.** Each row takes one claim from the unit's own wording and gives it a status:

- **Supported**: the sources confirm the claim.
- **Partly supported**: some of the claim is confirmed, but some is unsourced, contested or framed differently by the sources.
- **Not supported**: no source read confirms the claim, or the sources contradict it.

Sources are given by their number in the section 7 ledger, which lists the full URL and dates for each. The full inline citations are in the section named in the last column.

### 8.1 Learning outcomes

| # | Claim (unit wording, condensed) | Status | Sources | Where |
|---|---|---|---|---|
| LO1 | LLM behaviour can be explained through context windows, reasoning vs non-reasoning vs hybrid models, non-determinism and token cost | Supported | 2, 3, 4, 5, 6, 7, 8, 12, 13, 15 | 3.1.1–3.1.6 |
| LO2a | Agents extend the core capabilities of LLMs | Supported | 19, 20, 21, 24 | 3.2.1–3.2.2 |
| LO2b | An agent is "a model in a loop with tools and memory" | Partly supported. Loop, tools and goal are supported. Memory as essential is contested: Anthropic includes it; Willison and Foundry treat it as optional or as a tool. | 19, 22, 23, 24, 25, 26 | 3.2.2 |
| LO3 | Agent loop: reason, call a tool, read the result, decide the next step, stop | Supported | 19, 21, 27 | 3.3.1 |
| LO4a | Prompting an agentic LLM is the first accomplishment | Partly supported. Evidence is indirect, and there is no enterprise measurement. | 32, 39, 41 | 3.4.1 |
| LO4b | Goal-oriented prompting (GCS) is the preferred mode to prompt agents | Partly supported. GCS is the program's own pattern. Goal-first advice is supported for reasoning models, but providers also require explicit instructions. No head-to-head study exists. | 32, 34, 37, 38, 39, 40 | 3.4.2, LO5 intro |
| LO5 | GCS prompts have clear goals, constraints, sources and a definition of success | Supported for each element. The "GCS" name and grouping are the program's own; no source uses them. | 32, 33, 34, 37, 38, 39 | 3.5.1–3.5.4 |
| LO6 | Some business problems need only goal-oriented prompting, not workflow or agent building | Partly supported. "Simplest first" is supported. The program's specific task list and five criteria are partly unsourced. | 24, 42, 43 | 3.6.1–3.6.4 |
| LO7a | The FDE runs a discovery interview to separate symptoms from root causes | Partly supported. Role sources are practitioner sources from outside the evidence window. The Five Whys critique is supported. Elicitation standards were not read. | 46, 47, 48, 49, 50 | 3.7.1–3.7.3 |
| LO7b | Interview answers can be turned into a GCS prompt | Not supported by any source. This is the program's own framework. | — (adjacent: 42) | 3.7.4 |
| LO7c | Discovery works as a meta-prompting approach to hone the GCS prompt | Partly supported. Meta-prompting and LLM-run elicitation are documented in research, not in business discovery. | 50, 51 | 3.7.5 |
| LO8a | LLM outputs can be evaluated with a gold test set and fact-level precision and recall | Supported | 53, 56, 57, 60 | 3.8.2–3.8.3 |
| LO8b | A gold set is only an indicator of the full scope of the problem | Supported | 55, 56, 58 | 3.8.4 |
| LO8c | Hallucinations outside the gold set can be identified and remediated before sharing | Supported. Each method has documented limits. | 53, 54, 56, 59, 61, 63, 64 | 3.8.6–3.8.7 |

### 8.2 Topics

| Topic | Claim (unit wording, condensed) | Status | Sources | Where |
|---|---|---|---|---|
| 1.1 | An LLM does next-token prediction | Supported | 1 | 3.1.1 |
| 1.1 | Next-token prediction explains both fluency and failure | Supported | 1 | 3.1.1 |
| 1.2 | A token is a unit of text, and text is split into tokens | Supported | 2, 3 | 3.1.2 |
| 1.2 | Code and numbers are split into tokens in particular ways | **Not supported**. No source with code or number examples was read. | — | 3.1.2, 9 |
| 1.3 | What fits in the context window | Supported | 4, 5 | 3.1.3 |
| 1.3 | The model forgets what falls out of the window | Supported, as truncation of content beyond the limit | 5, 19 | 3.1.3 |
| 1.3 | "Lost in the middle" effects | Supported | 7, 8 | 3.1.3 |
| 1.3 | The model has no memory between calls | Supported | 5, 6 | 3.1.3 |
| 1.4 | Reasoning models "think" before answering | Supported | 4, 6 | 3.1.4 |
| 1.4 | Extended reasoning helps on some tasks and only adds cost on others | Supported. On some tasks it also lowers accuracy. | 11, 12, 4 | 3.1.4 |
| 1.4 | Hybrid models switch between modes | Supported | 4, 6, 10 | 3.1.4 |
| 1.5 | Temperature and sampling cause different outputs | Partly supported. The sampling mechanism is described in 13. No formal temperature/top-p definition was read. | 13 | 3.1.5 |
| 1.5 | The same prompt gives different outputs | Supported | 13 | 3.1.5 |
| 1.5 | Non-determinism has implications for reliability and testing | Supported, as an inference from 13 | 13, 4 | 3.1.5 |
| 1.6 | Input and output tokens are priced differently | Supported | 3, 15 | 3.1.6 |
| 1.6 | Reasoning tokens drive cost | Supported | 4 | 3.1.6 |
| 1.6 | Long contexts drive cost | Supported, with provider-specific rules | 5, 15, 3 | 3.1.6 |
| 1.6 | Cost, speed and quality trade off | Supported | 14, 4 | 3.1.6 |
| 1.6 | Azure prices for the unit's models | **Not supported**. Azure prices were not retrievable. | 16 | 4.7, 9 |
| 2.1 | A plain LLM has no live data | Supported | 19, 20 | 3.2.1 |
| 2.1 | A plain LLM cannot take actions | Supported | 19, 20 | 3.2.1 |
| 2.1 | A plain LLM has no persistence | Supported | 21, 22 | 3.2.1 |
| 2.1 | A plain LLM has a fixed knowledge cutoff | Supported | 18 | 3.2.1 |
| 2.2 | Agent = model in a loop with tools | Supported | 23, 24, 25, 26, 19 | 3.2.2 |
| 2.2 | Agent = model in a loop with memory | Partly supported (memory contested) | 23, 24, 22 | 3.2.2 |
| 2.3 | A tool call can be search, code execution, an API or file access | Supported | 19, 21, 22 | 3.2.3 |
| 2.3 | How the model chooses a tool | Supported. OpenAI's `tool_choice` values are unverified. | 20, 21 | 3.2.3 |
| 2.4 | Short-term memory is the context or scratchpad | Supported | 19, 23, 25 | 3.2.4 |
| 2.4 | Long-term memory is files, stores and retrieval | Supported | 19, 22, 25 | 3.2.4 |
| 2.5 | Autonomy spectrum: agentic chat assistant → GenAI workflow → agentic workflow → autonomous agent | **Not supported as named**. This is the program's own teaching framework. Comparable spectra exist with different axes. | 24, 26, 28 | 3.2.5 |
| 3.1 | Loop: reason → act → observe → decide → repeat or stop | Supported | 19, 27 | 3.3.1 |
| 3.2 | Observations feed back into context and steer the next step | Supported | 19, 21, 27 | 3.3.2 |
| 3.3 | Stopping conditions: goal met, budget or step limit, error, or need for human input | Supported | 19, 24, 27 | 3.3.3 |
| 3.4 | Loops fail through infinite or repeated loops | Supported (step repetition; unbounded runs) | 19, 29 | 3.3.4 |
| 3.4 | Loops fail by drifting off the goal | Supported | 30, 29 | 3.3.4 |
| 3.4 | Loops fail through compounding errors | Partly supported. Named as a risk; no figure. | 24 | 3.3.4 |
| 3.4 | Loops fail through context bloat | Supported | 19, 25 | 3.3.4 |
| 3.5 | A real agent transcript can be read step by step | Partly supported. The trace format and folder were identified; no specific trace was opened. | 31, 19, 22 | 3.3.5 |
| 4.1 | Useful output comes just from interacting with an agentic LLM | Partly supported | 39, 41, 32 | 3.4.1 |
| 4.2 | Scripting each step underuses an agent and makes it brittle | Partly supported. The evidence is mixed: providers also advise explicit steps where order matters. | 34, 37, 32, 40 | 3.4.2 |
| 4.3 | Treat the agent like a capable colleague who needs the outcome | Supported (new-employee analogy) | 32, 39 | 3.4.3 |
| 4.4 | Vague prompts lead to under-specified goals and invented assumptions | Supported | 40, 41 | 3.4.4 |
| 4.4 | Vague prompts make agents stop too early or too late | Supported, through provider guidance on eagerness and stopping | 35, 36, 32 | 3.4.4 |
| 5.1 | The Goal is a clear, single, outcome-focused objective | Supported, except "single", which is the program's framing | 34, 38, 39 | 3.5.1 |
| 5.2 | Context includes background | Supported | 32, 39 | 3.5.2 |
| 5.2 | Context includes constraints | Supported | 37, 38 | 3.5.2 |
| 5.2 | Context includes sources | Supported | 37, 38 | 3.5.2 |
| 5.2 | Context includes audience | Partly supported. Only indirect evidence. | 32 | 3.5.2 |
| 5.3 | Success criteria give a concrete, checkable definition of done | Supported | 32, 33, 34 | 3.5.3 |
| 5.4 | GCS templates and before/after worked examples | Supported for provider before/after pairs. The template and the claims rewrite are illustrative. | 32, 36 | 3.5.4 |
| 5.5 | Iterate by diagnosing a weak output | Supported | 33, 38, 35 | 3.5.5 |
| 5.5 | A weak output traces back to a missing G, C or S | **Not supported** as a sourced method. This is the program's own diagnostic. | — | 3.5.5 |
| 6.1 | Decision framework: prompt vs GenAI workflow vs agentic workflow | Partly supported. Vendors give "simplest first" decision paths. The five-criteria framework is the program's own. | 24, 42, 43 | 3.6.1 |
| 6.1 | Criterion: frequency | **Not supported** by a named source | — | 3.6.1 |
| 6.1 | Criterion: volume | **Not supported** by a named source | — | 3.6.1 |
| 6.1 | Criterion: integrations | Supported | 43 | 3.6.1 |
| 6.1 | Criterion: need for determinism | Supported | 43, 42 | 3.6.1 |
| 6.1 | Criterion: risk | Supported | 24, 43 | 3.6.1 |
| 6.2 | A prompt is enough for summaries and Q&A over fixed documents | Supported | 43, 24 | 3.6.2 |
| 6.2 | A prompt is enough for research briefs, comparisons, drafting, one-off analysis and meeting synthesis | Partly supported. These map by inference only. | 43, 24 | 3.6.2 |
| 6.3 | Signal of outgrowing a prompt: repeated runs | Supported | 43 | 3.6.3 |
| 6.3 | Signal of outgrowing a prompt: many systems involved | Supported | 43 | 3.6.3 |
| 6.3 | Signal of outgrowing a prompt: auditability needs | **Not supported** by a named source | — | 3.6.3 |
| 6.3 | Signal of outgrowing a prompt: strict SLAs | **Not supported** by a named source | — | 3.6.3 |
| 6.4 | Over-engineering is an anti-pattern | Partly supported. Vendor guidance plus an out-of-window analyst *prediction*; no measured data. | 24, 44 | 3.6.4 |
| 7.1 | The FDE mindset is embedding with the client | Partly supported (practitioner, out of window) | 48, 49 | 3.7.1 |
| 7.1 | The FDE mindset is solving the real problem, not the stated one | Partly supported. "Always Be Scoping" is reported second-hand. | 48 | 3.7.1 |
| 7.2 | Symptom vs root-cause technique: the 5 Whys | Supported, with a documented critique | 46, 47 | 3.7.2 |
| 7.2 | Symptom vs root-cause techniques: current-state walkthroughs and pain-point mapping | **Not supported**. No source was read. | — | 3.7.2, 9 |
| 7.3 | Discovery interview structure: question bank, stakeholders, data and sources, constraints, success | **Not supported** by a named standard. This is the program's own framework. | 50 (adjacent) | 3.7.3 |
| 7.4 | Mapping: root cause → Goal; environment and constraints → Context; KPIs → Success | **Not supported**. This is the program's own framework. | — (context: 45) | 3.7.4 |
| 7.5 | An LLM can draft interview questions, find gaps and refine the GCS prompt | Partly supported. Research shows LLM elicitation and meta-prompting; vendor tools were not read. | 50, 51 | 3.7.5 |
| 8.1 | "Looks right" is not "is right" | Supported | 52, 55, 59, 60 | 3.8.1 |
| 8.2 | A gold test set has representative inputs | Supported | 56, 58 | 3.8.2 |
| 8.2 | A gold test set has expert reference answers | Supported | 53, 58 | 3.8.2 |
| 8.2 | Reference answers are broken into atomic facts | Supported | 60, 57 | 3.8.2 |
| 8.3 | Precision = correct facts stated ÷ all facts stated | Supported | 60, 53 | 3.8.3 |
| 8.3 | Recall = gold facts captured ÷ all gold facts | Supported. Foundry's recall-aspect evaluator is the closest documented form; SAFE uses a length-normalised variant. | 53, 57 | 3.8.3 |
| 8.3 | Scoring and interpreting the precision–recall tradeoff | Supported | 1, 55 | 3.8.3 |
| 8.4 | A gold set is a sample, not the whole problem space | Supported | 58, 56 | 3.8.4 |
| 8.4 | Watch for coverage gaps and distribution shift | Supported | 58, 56, 55 | 3.8.4 |
| 8.5 | Hallucination type: fabricated facts | Supported | 62, 58 | 3.8.5 |
| 8.5 | Hallucination type: wrong attribution | Partly supported (not a top-level category) | 62 | 3.8.5 |
| 8.5 | Hallucination type: unsupported inference | Partly supported | 62 | 3.8.5 |
| 8.5 | Hallucination type: outdated information | Partly supported (a cause in the sourced taxonomy) | 62 | 3.8.5 |
| 8.6 | Detection by checking claims against sources | Supported, with documented limits | 53 | 3.8.6 |
| 8.6 | Detection by demanding citations | Supported, with documented limits | 54, 59 | 3.8.6 |
| 8.6 | Detection by self-consistency | Supported, with documented limits | 63, 64 | 3.8.6 |
| 8.6 | Detection by LLM-as-judge | Supported, with documented limits | 61, 56 | 3.8.6 |
| 8.6 | Detection by human spot checks | Supported, with documented limits | 56, 57 | 3.8.6 |
| 8.7 | Remediation: grounding in sources | Supported | 54, 59 | 3.8.7 |
| 8.7 | Remediation: tightening constraints | Supported | 54 | 3.8.7 |
| 8.7 | Remediation: "say I don't know" | Supported | 54, 1 | 3.8.7 |
| 8.7 | Remediation: a review checklist | Supported in principle (58). The specific checklist is illustrative. | 58 | 3.8.7 |

### 8.3 Ecosystem, platform and hands-on wording

| Claim (unit wording) | Status | Sources | Where |
|---|---|---|---|
| "Microsoft Foundry (model deployments)" | Supported. This is the current name and the current concept. | 65, 71 | 4.1–4.2 |
| "**Azure ML Studio**" | **Not supported as written.** The current name is **Azure Machine Learning studio**. | 77 | 4.1 |
| "Foundry SDK: projects, model deployments, model calls" | Supported. The SDK is `azure-ai-projects` 2.x (2.12.1, released 2026-12-16) with an OpenAI client and the Responses API. | 66, 70 | 4.2 |
| "Foundry models" | Partly supported. Capitalise as "Foundry Models" when referring to the service. | 69, 75 | 4.1 |
| "Token tracking per run" | Supported. `usage` per response; Azure Monitor metrics per deployment. Chat Completions field names are partly unverified. | 4, 80 | 4.3 |
| "Scoring outputs: correct, wrong, made up, not found" | Partly supported. These are the program's own labels; they map onto sourced categories. | 62, 60 | 3.8.3, 6 |
| "Pass marks: acceptable vs unacceptable" | Partly supported. Foundry evaluators default to a threshold of 3 on 1–5. Pass marks for fact-level precision and recall are the program's own. | 53 | 6 |
| Python, VS Code, Claude Code, Git/GitHub | **Not verified.** Not researched for this unit. | — | 9 |
| Prompt flow (implied by "Azure ML Studio") | Retiring on **2027-04-20**. Do not teach it. | 77 | 4.7 |

### 8.4 Common misreadings tested

| Misreading | Status | Sources | Where |
|---|---|---|---|
| A fluent answer is a correct one | **Not supported** (refuted) | 1, 52 | 3.1.1, 3.8.1 |
| The model remembers earlier calls | **Not supported** (refuted at the API level) | 5, 6 | 3.1.3 |
| More reasoning always improves the answer | **Not supported** (refuted) | 11, 12, 4 | 3.1.4 |
| Temperature 0 makes output fully repeatable | **Not supported** (refuted) | 13, 4 | 3.1.5 |
| An agent is simply a smarter chatbot | **Not supported** (refuted: the loop, not answer quality, defines an agent) | 19, 23, 26 | 3.2.2 |
| A high gold-set score means the model is safe on all inputs | **Not supported** (refuted) | 58, 56, 55, 1 | 3.8.4 |

## 9. Contradictions, undated sources, unread sources and unsupported claims

### 9.1 Contradictions between sources, and contradictions with the unit's framing

**Conflicts on a single page or between dates.**

1. **The Azure reasoning page contradicts itself on temperature support** (source 4). The prose says reasoning models other than GPT-6 Astra don't support `temperature`, `top_p` or `logprobs`. The feature table marks them as supported for the GPT-6 models. *Neither is preferred.* Teach "many reasoning models reject sampling parameters; check the live page for your deployment".
2. **The Microsoft CAF page has conflicting dates** (source 43). Its metadata says 2026-06-02 and its footer says 2026-04-10. Both fall before the product window. *Preferred: the later metadata date.* The page was used only for decision guidance, not for product facts, and the stored copy dated 2026-10-31 still had the content.
3. **The Microsoft RAG evaluators page has conflicting dates** (source 53). Its footer says 2026-06-02, which is outside the window, and its metadata says 2026-11-24. *Preferred: source 76 (2026-11-17) for evaluator names and preview status.* Source 53 is used only for its evaluator definitions, which are consistent with source 76.
4. **The Azure AI Inference SDK is described as "now-retired" without a date, and PyPI shows no deprecation** (sources 78 and 67). The migration page's footer date, 2026-06-11, falls before the window, while its metadata date, 2026-10-19, falls inside it. *Preferred: Microsoft Learn,* because it is the primary source and more recent, and source 65 corroborates that the SDK is legacy. The retirement date remains unconfirmed.
5. **The FCA page date** (source 45). The page shows 2026-11-19 and the metadata shows 2026-11-18. *Preferred: the visible date.*

**Conflicts between providers' advice.**

6. **Explicit instructions vs goal-level prompting.** Anthropic (32), Microsoft (37) and OpenAI's GPT-5.2 guide (36) favour explicit instructions. OpenAI's reasoning guide (34) and Hylak (39) favour high-level goals. *Not resolved by preference.* The brief reports both and teaches a hybrid. This partly contradicts the unit's framing of topic 4.2.
7. **Ask vs proceed.** GPT-5's persistence guidance (35) and GPT-5.2's research appendix (36) say not to hand back to the user. GPT-5.2's uncertainty block (36) and Ambig-SWE (41) say asking helps. Anthropic (32) offers both defaults. *The right default depends on the task and the risk.*

**Conflicts between sources on definitions.**

8. **Is memory part of the agent definition?** Anthropic includes it (24). Willison (23) and Foundry (22) treat it as optional or as a tool. This partly contradicts the unit's wording in LO2.
9. **"Confabulation" means different things.** NIST (58) uses it broadly. Farquhar et al. (64) use it narrowly, for arbitrary errors.
10. **The hallucination taxonomy differs from the unit's.** Huang et al. (62) treat outdated knowledge as a *cause*, not an output type. "Wrong attribution" is not a top-level category there. This contradicts the unit's four-type framing in part.

**Conflicts with the unit's own framing.**

11. **The autonomy spectrum.** The published spectra (24, 26, 28) separate control structure from interaction mode. The unit's four-step scheme mixes the two.
12. **6.3 auditability and SLAs.** No source names them as triggers. Sources point determinism and auditability needs toward *workflows*, not agents.

**Conflicts between original and secondary sources, and smaller discrepancies.**

13. **"22x" vs "2x".** Secondary write-ups say "22x". The original (40) says 2x. *Preferred: the original.*
14. **Token rules of thumb are tokenizer-specific.** OpenAI's ¾-word rule (2) does not match Anthropic's newer tokenizer, which produces about 30% more tokens (3). These figures are not interchangeable, but they do not contradict each other.
15. **Long-context pricing rules differ by provider** (15 vs 3). This is a difference, not an error.
16. **A thinking budget is not a cap.** Anthropic's `budget_tokens` is "a target and not a cap" (9), which differs from the common assumption that it is a hard limit.
17. **MAST counts are multi-agent.** MAST (29) measured multi-agent systems. Applying its prevalences to single agents is an inference.

### 9.2 Undated sources and how currency was confirmed

**Sources dated by a related date only.**

| Source | Dating issue | How currency was handled |
|---|---|---|
| 52 Vectara | Repository undated. | README "last updated 2026-10-22"; in window. |
| 38 Google | No published date. | Last updated 2026-10-13; in window. |
| 58 NIST | Publication day not shown. | ERB approval 2024-07-25. Used as a foundational standards text. |
| 40, 41 arXiv | Version dates differ from v1. | Each URL points to a specific version; the version date is given. |

**Undated live product documentation, confirmed current on the access date (2026-12-24).**

| Source | How currency was confirmed |
|---|---|
| 3 Anthropic pricing | Live fetch; lists the current Claude 5.x family. |
| 6 Adaptive thinking | Live fetch; lists Claude Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5. |
| 9 Extended thinking | Live fetch; refers to the Claude 4.7+ deprecation. |
| 15 OpenAI pricing | Contains notes dated 2026-07-30 and 2026-12-15. |
| 18 Anthropic models overview | Live fetch; lists Opus 5.6 with an October 2026 cutoff. |
| 19 Claude Agent SDK | Live fetch; references Claude Code v2.1.217. |
| 20 OpenAI function calling | Copy dated 2026-12-20; mentions GPT-6 Astra. |
| 26 smolagents | v1.26.0 version selector; copy dated 2026-12-11. |
| 32 Anthropic prompting best practices | Links model-specific guides released after June 2026. |

**Undated live docs where currency was inferred only from the fetch date, with no version marker.** These are used only for stable behaviour or durable principles.

| Source | Note |
|---|---|
| 5 OpenAI conversation state | Copy dated 2026-12-19. `previous_response_id` is corroborated by source 66 (2026-12-16). |
| 14 OpenAI latency | Copy dated 2026-12-19. |
| 21 Anthropic tool use | Live fetch. |
| 27 OpenAI Agents SDK | Copy dated 2026-12-23. |
| 31 SWE-agent docs | Live fetch; states maintenance-only status. |
| 54 Anthropic reduce hallucinations | Live fetch. |

**Undated or out-of-window sources that could NOT be confirmed current.** These are used only for canonical ideas.

| Source | Status | Limit on use |
|---|---|---|
| 2 OpenAI tokens help article | Undated; copy date unknown. | Presented only as "OpenAI's rule of thumb". |
| 16 Azure OpenAI pricing | Live, but prices not rendered. | No price stated. |
| 33 Anthropic define-success | Undated; truncated; currency not confirmed. | Used for the SMART-style criteria concept and the evaluation-cycle concept only. |
| 34 OpenAI reasoning best practices | Undated; still refers to o-series models, so it may be stale. | Durable principles only. |
| 35 GPT-5 prompting guide | Archived. | Foundational vocabulary only. |
| 36 GPT-5.2 prompting guide | Dated 2025-12-11 but archived. | Foundational vocabulary only. |
| 37 Microsoft prompt engineering | Last updated 2026-05-13, before the product window. | Durable principles only. |
| 42 OpenAI practical guide (PDF) | Undated. | Decision guidance, not product facts. Do not state a publication date. |
| 47 PSNet | Undated. | A citation summary of a dated paper. |
| 24 Anthropic Building effective agents | Dated 2024-12-19; a later modification is noted but its date was not captured. | Foundational. |

**Product-fact sources dated on the boundary of the window.** These were checked against a second page:

- **Source 78** (footer 2026-06-11, metadata 2026-10-19). Corroborated by source 65.
- **Source 53** (footer 2026-06-02). Corroborated by source 76.
- **Source 79** (2026-06-24). Read but not used for any claim.

### 9.3 Relevant sources found but not read

**Note on the source cap.** The six research streams together recorded roughly 86–90 reads, which is 80 distinct sources. That exceeds the spec's 60-source stop rule (see section 1). The sources below were identified as relevant but were not read. Two fetches failed and returned nothing:

- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reproducible-output (the `seed` parameter)
- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/monitor-openai

**LO1.**

- Papers and model documents:
  - NoLiMa (Modarressi et al., arXiv 2502.05167).
  - RULER (Hsieh et al., arXiv 2404.06654).
  - The full OpenAI hallucination paper (arXiv 2509.04664).
  - The GPT-5 System Card: the original source of the SimpleQA figures and of the router.
- Provider and tool documentation:
  - OpenAI's reasoning guide.
  - OpenAI and Azure docs on `seed` and `system_fingerprint`.
  - The tiktoken README.
  - Anthropic's token-counting docs.
  - Microsoft Learn pages on Chat Completions and Responses statelessness.
  - The Azure pricing calculator.
  - Google Gemini thinking docs.

**LO2 and LO3.**

- Agent overviews and papers:
  - The Google/Kaggle "Agents" whitepaper (Wiesinger, Marlow, Vuskovic, 2024) and its 2025 companion.
  - Lilian Weng, "LLM Powered Autonomous Agents" (2023-06-23).
  - CoALA (Sumers et al., arXiv 2309.02427).
  - ReAct (Yao et al., arXiv 2210.03629).
  - Chip Huyen, "Agents" (January 2025).
  - METR reports.
- Microsoft documentation:
  - The Microsoft Agent Framework overview.
  - Foundry tracing and the OpenTelemetry GenAI semantic conventions docs.
  - The Foundry function-calling and memory docs.
- OpenAI documentation: the OpenAI Agents SDK human-in-the-loop guide and the `max_turns` API reference.
- Agent traces: the SWE-agent GitHub `trajectories/` folder (https://github.com/SWE-agent/SWE-agent/tree/main/trajectories) and mini-swe-agent.

**LO4 and LO5.**

- Provider prompting guidance:
  - Anthropic, "Writing effective tools for agents".
  - Anthropic's model-specific prompting pages, for example Claude Fable 5.2.
  - Microsoft Learn system-message design and safety system messages.
  - OpenAI "Prompt guidance" (https://developers.openai.com/api/docs/guides/prompt-guidance) and "Using GPT-5.2".
  - The Microsoft training module "Write more effective prompts" (https://learn.microsoft.com/training/modules/apply-prompt-engineering-azure-openai/3-write-effective-prompts).
- Research papers:
  - LHAW (arXiv 2602.10525).
  - "Ask Early, Ask Late, Ask Right" (arXiv 2605.07937).
  - ClarifyMT-Bench (arXiv 2512.21120).
  - QuestBench (arXiv 2503.22674).
  - The ACL Anthology page for Yang et al. (https://aclanthology.org/2026.findings-acl.441/).
- Other prompt frameworks: CO-STAR (Sheila Teo, 2023) and the Role-Task-Format (RTF) framework.

**LO6.**

- Google Cloud Architecture Center, "Choose a design pattern for your agentic AI system".
- Azure Architecture Center, "AI agent orchestration patterns".
- Anthropic Economic Index reports.
- OpenAI/NBER, "How People Use ChatGPT".
- Microsoft Work Trend Index 2026.
- The MIT NANDA report "The GenAI Divide": the original was not read. Only secondary coverage was found (The Register; Yahoo/Fortune), and that coverage was excluded as aggregator material.

**LO7.**

- FDE role sources:
  - Palantir blog posts on FDEs.
  - OpenAI's and Anthropic's own FDE pages.
  - CIO, "There are two completely different roles called FDE" (https://www.cio.com/article/4206312/there-are-two-completely-different-roles-called-fde.html).
  - First Round Review on FDEs: hiring-oriented, so excluded.
- Quality-improvement method sources (the 7.2 gap):
  - ASQ fishbone/Ishikawa resources.
  - IHI QI Essentials Toolkit.
  - The NHS England QSIR tools library.
  - Lean Enterprise Institute, and Rother and Shook's *Learning to See*.
  - Nielsen Norman Group and *This is Service Design Doing* on journey mapping.
  - Ohno, *Toyota Production System*.
- Elicitation standards (the 7.3 gap):
  - IIBA BABOK v3.
  - ISO/IEC/IEEE 29148:2018.
  - Teresa Torres, *Continuous Discovery Habits*.
  - Rob Fitzpatrick, *The Mom Test*.
- Requirements-elicitation research:
  - arXiv 2507.02858 (follow-up question generation).
  - ReqElicitGym (arXiv 2602.18306).
  - "From Chat to Interview" (arXiv 2605.05828).
  - Research on clarifying questions in general.
- Vendor prompt tools (the 7.5 gap): the Anthropic Console prompt generator and improver, the OpenAI Playground "Generate" and prompt optimizer, and Foundry prompt tools.
- Insurance regulation:
  - The FCA/FOS thematic report itself.
  - FCA Handbook ICOBS 8.1.
  - NAIC Unfair Claims Settlement Practices Model Act (#900).
  - Regulation Tomorrow's November 2026 summary.

**LO8.**

- OpenAI system cards and evaluation documents:
  - GPT-5.6 system card (https://deploymentsafety.openai.com/gpt-5-6/gpt-5-6.pdf).
  - GPT-5.5 Instant system card (https://deploymentsafety.openai.com/gpt-5-5-instant).
  - GPT-5.6 August Updates (https://cdn.openai.com/pdf/GPT_5_6_August_Updates.pdf).
  - The GPT-5 production hallucination eval-set notes.
- Research and practitioner sources:
  - arXiv 2601.03267 (topic not checked).
  - The Oxford OATML blog on semantic entropy.
  - Ji et al. 2023 (intrinsic vs extrinsic hallucination).
  - VeriScore.
  - The RAGAS docs.
  - Eugene Yan's writing on evals.
  - Classic test-set-reuse papers.
- Microsoft documentation:
  - Azure AI Content Safety groundedness-detection docs.
  - The Foundry evaluation-approach docs.
  - The Foundry ground-truth dataset page.
  - The Foundry AI-assisted evaluator overview.
- Other provider guidance: OpenAI's evals best practices and Anthropic's "create strong empirical evaluations".

**Platform.**

- Rename and launch announcements:
  - The Microsoft Ignite 2025 Book of News, or a Foundry rename blog post.
  - "Introducing Anthropic's Claude models in Microsoft Foundry" (Nov 2025).
  - Anthropic's and Claude's Foundry announcement and changelog pages.
- Microsoft Learn pages:
  - The Foundry "navigate from classic" page.
  - monitor-openai-reference.
  - The Foundry Models lifecycle and support policy page.
  - The prompt flow → Agent Framework migration page.
  - The Foundry partner and community models page.
  - The quota how-to page.
- Retirement claims not verified:
  - A practitioner page claiming an Azure AI Inference SDK deadline of 26 August 2026 (jannikreinhard.com).
  - A Learn Q&A thread on the Assistants API deprecation in August 2026.
- Package and pricing sources:
  - The azure-sdk-for-python CHANGELOG.
  - The openai package version history.
  - Search-result-only listings of the foundry-classic SDK overview and the old `/azure/ai-foundry/` pages.

### 9.4 Unsupported or unverified claims

**Claims made by the unit that no source supports.** These are taught only as the program's own framework or flagged as unverified.

- GCS as a named pattern.
- The four-label autonomy spectrum.
- The five-criteria decision framework: frequency and volume have no source.
- Auditability and SLAs as signals of outgrowing a prompt.
- The discovery-interview structure.
- The discovery-to-GCS mapping.
- The G/C/S diagnostic.
- Current-state walkthroughs and pain-point mapping (no source read).
- How code and numbers are tokenized.
- A formal definition of temperature and top-p.
- "Azure ML Studio" as a product name.
- Python, VS Code, Claude Code and Git/GitHub facts (not researched).

**Claims found in notes or secondary material that could not be verified.** Do not teach these as fact.

- *Determinism and reasoning:*
  - The `seed` parameter is "best effort" (`system_fingerprint`).
  - How the GPT-5 router works.
  - That BPE is the named algorithm for current models.
  - The Qwen3 `/think` and `/no_think` syntax.
- *Prices, latency and quotas:*
  - Any Azure per-token price.
  - Latency rules of thumb, such as halving output tokens halving latency.
  - How TPM is estimated per request.
  - Chat Completions `prompt_tokens` and `completion_tokens` field names: only `completion_tokens_details.reasoning_tokens` is confirmed.
- *Agents and the loop:*
  - The OpenAI Agents SDK default `max_turns` of 10.
  - OpenAI `tool_choice` values.
  - The Anthropic wording "LLMs using tools based on environmental feedback in a loop".
  - Weng's planning + memory + tool use framing.
  - CoALA's memory split.
  - MAST's venue.
  - Feng et al.'s Knight Institute publication.
- *Prompting:*
  - The OpenAI "senior co-worker vs junior co-worker" analogy: not found on the current page.
  - Hylak's exact "one shot" wording.
- *Statistics:*
  - The MIT NANDA "95%" figure: the original was not traced, so it is unusable.
  - The Gartner 40% figure: outside the evidence window and a prediction from a poll, so usable only with that label.
  - The SimpleQA figures: traced only to OpenAI's own summary, because the GPT-5 System Card was not read.
  - Chroma's numeric accuracy drops.
  - Any measured figure for "compounding errors".
  - Independent replication of Vectara's results.
- *Evaluation methods:*
  - SAFE's F1@K formula: taken from the paper body, not confirmed from the abstract.
  - NIST MS-2.5-001's exact wording.
  - Ji et al.'s intrinsic/extrinsic definitions.
  - Venues for Magesh et al., SelfCheckGPT and SAFE, and Magesh's "misgrounded" typology.
- *Platform dates and status:*
  - The Azure AI Inference SDK retirement date.
  - The Assistants API retirement in August 2026.
  - That the Microsoft Foundry rename was announced at Ignite in November 2025.
  - A November 2025 Claude-in-Foundry preview launch: partly supported, since source 72 mentions only the November 2025 partnership.
  - The Claude catalogue category in Foundry.
  - Retirement dates for hub-based projects and Foundry (classic).
  - A GA date for Foundry Agent Service as a whole.
  - The GA status of tracing.
  - Footnoted dates in the model-retirement table.
- *Other:*
  - The a16z author and date (mirror only).
  - The wording of FCA ICOBS 8.1.

## 10. Evidence gaps and adjacent findings

### 10.1 Research questions left unanswered or only partly answered

**Partly answered.**

- **LO1: how tokenization splits code and numbers.** No source with examples was read. Trainers should demonstrate it live.
- **LO3: a real, public agent trace to read step by step.** The trace format and the GitHub folder were identified (SWE-agent), and an official walkthrough exists. No specific real trajectory was opened or cited.
- **LO4: evidence for goal-style over instruction-style prompting.** The evidence is thin. No controlled head-to-head study was found, and providers' advice conflicts.
- **LO6: documented criteria for prompt vs workflow vs agent.** Answered for "simplest first", determinism, integrations and risk. Frequency, volume, auditability and SLAs remain unsourced.
- **LO6: over-engineering as a documented failure.** There is no measured, in-window evidence. Only vendor guidance and an out-of-window analyst prediction exist.
- **LO7: established methods for separating symptoms from root causes.** Only the Five Whys critique (Card) was sourced. The other methods named in 7.2 were not read.
- **LO7: documented practice of using an LLM to draft interview questions and refine a prompt.** Supported by research only (LLMREI, meta-prompting). No vendor tool or practitioner documentation was read.

**Unanswered.**

- **LO7: established methods for structuring a discovery interview.** The elicitation standards were not read.
- **LO7: how interview answers map to Goal, Context and Success.** No source; the mapping is the program's framework.

**Platform requirements.**

- `seed` behaviour: unverified.
- The full Chat Completions usage schema: unverified.
- Azure per-token prices: unavailable.
- TPM estimation: unverified.

**Incident evidence.** No agent incident reports published on or after 2025-12-24 were found. Topic 3.4 relies on pre-window taxonomies (MAST, goal drift).

**Fresh absolute hallucination rates.** No absolute OpenAI hallucination rates were found from on or after 2025-12-24. The GPT-5.5 card reports relative figures only.

**Topics short of the three-source condition.**

| Topic | Sources read | Gap |
|---|---|---|
| 7.3 | One adjacent source | No elicitation standard. |
| 7.4 | None | The mapping is the program's own. |
| 7.2 | One paper and its summary | — |
| 7.5 | Two | — |
| 6.2 | Two | — |
| 6.4 | Two | — |
| 3.5 | Three | No specific real trace opened. |

**Single-provider coverage.**

- Knowledge-cutoff evidence comes from Anthropic only.
- Reasoning-mode coverage is limited to OpenAI/Azure, Anthropic and Qwen. Google Gemini thinking docs were not consulted.

### 10.2 Adjacent findings outside the unit's scope

These are recorded for the curriculum team and should not be taught in Week 1.

- **OpenAI service changes.** OpenAI renamed "Priority processing" to "Fast mode" on 30 July 2026, and stops new self-serve fine-tuning jobs from 15 December 2026. [source: https://developers.openai.com/api/docs/pricing, published undated, accessed 2026-12-24]
- **Claude in Foundry.** Claude in Microsoft Foundry is generally available, billed as Claude Consumption Units, with Anthropic as the SLA provider. [source: https://azure.microsoft.com/en-us/blog/claude-in-microsoft-foundry-is-now-generally-available/, published 2026-06-29, accessed 2026-12-24]
- **Foundry Agent Service features.** Foundry Agent Service offers generally available voice agents and A2A v1.0. A2A v0.3, the Microsoft Copilot harness and the agent optimizer are in preview. [source: https://learn.microsoft.com/en-us/azure/foundry/agents/overview, published 2026-12-11, accessed 2026-12-24]
- **Prompt-cache retention.** Azure prompt caching offers extended retention of up to 24 hours. GPT-5.6 and later have cache time-to-live options of 30 minutes or 12 hours. [source: https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/prompt-caching, published 2026-09-09, accessed 2026-12-24]
- **Microsoft CAF guidance.** CAF advises starting multi-agent systems only when a use case crosses security and compliance boundaries or involves several teams. Its technology path runs SaaS agents → Copilot Studio → Microsoft Foundry → GPUs and containers. [source: https://learn.microsoft.com/azure/cloud-adoption-framework/ai-agents/business-strategy-plan, published 2026-02-13, accessed 2026-12-24]
- **"Agent washing."** Gartner says only "about 130" of the thousands of agentic AI vendors are real. This is out of window and is market-adjacent, so it was excluded from teaching. [source: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027, published 2025-06-25, accessed 2026-12-24]
- **Raw reasoning extraction.** Extracting raw reasoning outside the reasoning-summary parameter "may violate the Acceptable Use Policy, and may result in throttling or suspension". [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-15, accessed 2026-12-24]
- **SWE-agent status.** SWE-agent is maintenance-only, and mini-swe-agent is recommended instead. [source: https://swe-agent.com/latest/usage/trajectories/, published undated, accessed 2026-12-24]
- **Quota errors.** Requests can return 429 errors even when token metrics appear below quota. [source: https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits, published 2026-08-20, accessed 2026-12-24]
- **Azure Machine Learning studio's role.** The Week 1 concepts do not need Azure Machine Learning studio. The curriculum team should decide whether it belongs in Week 1 at all, given the prompt flow retirement and Microsoft's statement that both products "work with LLMs". [source: https://learn.microsoft.com/en-us/azure/machine-learning/overview-what-is-azure-machine-learning, published 2026-09-04, accessed 2026-12-24]