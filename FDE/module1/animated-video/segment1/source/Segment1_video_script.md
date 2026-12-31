# Video script: Segment 1

How a language model generates text, what it processes, how much it holds, how it reasons, why outputs vary and what each call costs.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "next-token" is read "next token". Liu and Gema are read as written; Zhou is read "Joe". "Thinking Machines Lab" is plain English words.
- Numbers in words ("one thousand one hundred and eighty-six"), years as "twenty twenty-five", money as "two dollars per million", percentages in words.

Pronunciation map (applied to the spoken text only):
- next-token -> next token
- Zhou -> Joe
- Both read as -> Both reed as
- continuations read well -> continuations reed well

---

## Segment 1: How Models Behave
*Source: `Segment1_video.html`*

### Intro (the built-in voice)

Hi everyone. A language model can return two different answers to one identical request, each stated with the same confidence. When a client is about to act on that output, the inconsistency becomes an operational risk. The behaviour follows from how models generate and process text. We cover prediction, tokens, context, reasoning, output variation and cost, applied to an illustrative case: an insurer whose claims take too long.

### Scene 1: How Models Behave

*What determines a model’s behaviour?*

A team builds a feature on a large language model, and one identical request returns two different answers. Both read as equally confident, and neither cites anything a reviewer could verify. For a system that a business will act on, this is a reliability problem, and it originates in how the model performs inference, from next-token prediction through to sampling. So which properties of a model determine what it returns, how far we can trust it, and what each call costs?

### Scene 2: What this video covers

*In this video we will*

Answering that requires the core mechanism first, since every later behaviour depends on it. We define next-token prediction, the token and the context window, which cover how a model generates, what it processes and how much it can hold. We then compare direct, reasoning and hybrid models. Next, we explain why an identical prompt produces different outputs. Finally, we estimate the cost and latency of a single call.

### Scene 3: Module objectives

*By the end of this module, we will be able to*

These behaviours underpin the whole module, and its objectives build directly on them. By the end, you will be able to explain how language models behave, and describe what an agent adds: an agent is a system in which a model plans and acts through tools across several steps. You will trace the agent loop, and write prompts that specify an outcome using the Goal, Context, Success pattern. You will judge when a single prompt is sufficient, and run discovery, the work of establishing a client’s actual problem before the team builds anything. Finally, you will evaluate model outputs and detect hallucinations.

### Scene 4: Next-token prediction

*The model predicts the next token*

Model behaviour traces back to one core operation. A large language model predicts the text that should come next, which we call next-token prediction. At every step it assigns a probability to each candidate token, selects one, appends it to the sequence and repeats. Pretraining optimises next-token likelihood, not factual accuracy, and later tuning does not guarantee it. This accounts for both the fluency and the failure mode. Probable continuations read well, and no step in the loop verifies a claim against a system of record, so a well-formed answer can be false. Consider an illustrative case that we follow throughout. The chief operating officer of a mid-size general insurer reports that claims are too slow. Complaints are rising, the regulator is asking questions, and the board wants an AI solution this quarter. A Forward Deployed Engineer, who builds such solutions alongside the client, asks an assistant why claims are slow. Given the prefix claims are slow because, the model weighs staffing, volume and weather as candidates, and selects staffing. Nothing in the case links staffing to the delay. The sentence sounds confident because of how the model generated it, and that confidence carries no evidence.

### Scene 5: Token

*Budgets count tokens*

The model predicts one token at a time, so the token is the unit that matters. A token can be a word, part of a word, punctuation, a space attached to a fragment, or a group of digits. An encoding is the fixed scheme that maps text to tokens, and different model families use different encodings. The engineering consequence is that identical text can produce different token counts. The sum two plus two equals four can come to five tokens under one encoding and seven under another, since they group the spaces differently. Identifiers and numbers split unevenly too. As an illustration, the claim number one two three four five in the insurer’s claims export might split as one hundred and twenty-three followed by forty-five, while another encoding separates every digit. The split also affects behaviour: in tested models, changing the grouping of digits changed addition accuracy. Word counts therefore make an unreliable budget, so we count tokens with the encoding of the model we deploy. Those counts matter because every call has a fixed token capacity.

### Scene 6: Context window

*The text one call can hold*

That capacity is the context window, the maximum number of tokens one call can hold. System instructions, conversation history, retrieved documents, the query and the generated output all share it. When the material exceeds the window, the application has to truncate or summarise, and whatever it drops never reaches the model. The model is also stateless between calls, since each request is independent. A chat that appears to remember is an application resending the prior turns. Fitting inside the window also offers no guarantee of use. Long inputs can show an effect known as lost in the middle. Liu and colleagues reported in twenty twenty-three that the models they tested often used evidence near the start or end more reliably than evidence in between. Suppose the claims export contains one sentence stating that nobody owns triage, the first sorting of new claims. Buried midway through, that sentence may escape the model. Omitted from the input, it is unavailable altogether, which is a separate failure with a separate fix. Context is therefore a finite budget, to be spent on what the task needs.

### Scene 7: Direct and reasoning models

*Reasoning adds cost; accuracy gains depend on the task*

Models also differ in how much computation they spend before answering. A direct model produces the answer from the input in a single pass. A reasoning model first generates intermediate tokens, for planning and checking, and then answers. The reply omits those reasoning tokens, yet they occupy the context window and the provider bills them as output. A hybrid model supports both modes: each request can enable or disable reasoning, or cap it with a token budget. Treat the three labels as shorthand for how much inference precedes the answer. More reasoning adds tokens and latency, and its effect on accuracy depends on the task. Gema and colleagues reported in twenty twenty-five that longer reasoning lowered accuracy on some task families, including counting with distractors. Zhou and colleagues found in twenty twenty-six that returns diminished at higher budgets, and that models sometimes abandoned a correct answer. For the insurer, extracting the chief operating officer’s stated concern from meeting notes is a direct task. Reconciling the service standard with the claims export on when the claims clock starts, the point from which delay counts, may justify reasoning.

### Scene 8: Same prompt, different outputs

*Temperature zero still varies*

Fixing the reasoning mode still leaves the output variable, and the cause lies in token selection. Under sampling, the model draws each token from its probability distribution. Temperature rescales that distribution: a high value flattens it, so less probable tokens win more often, and a low value concentrates it on the leading candidate. Each token conditions the next, so a single different choice can send two responses down separate paths. Run the claims question repeatedly at a high temperature, and the answers might cite too few handlers, then an old claims system, then rising volume. A temperature of zero gives greedy decoding, which takes the top-scoring token every time and in principle yields one output. Hosted inference can break that assumption. In September twenty twenty-five, Thinking Machines Lab sent one thousand identical requests to a large open model at temperature zero and received eighty distinct completions. All agreed for the first one hundred and two tokens and diverged at token one hundred and three. The inference kernels were not batch-invariant: server load set the batch size, and batch size shifted the floating-point results enough to change the top token. A single run therefore establishes little, so we run each test case several times and evaluate the spread of outcomes.

### Scene 9: Cost and latency of a call

*The provider bills every input and output token*

Repeated runs multiply spend, which makes the cost of one call worth estimating. Input tokens are everything we send, and output tokens are everything the model generates, including any reasoning tokens. Inference runs in two phases. Prefill processes the whole prompt, and decode then generates the output one token at a time, so a long answer adds more latency than an equally long prompt. Take a usage record with seventy-five input tokens and one thousand one hundred and eighty-six output tokens, of which one thousand and twenty-four are reasoning. Apply those counts to one run of the claims question, at illustrative rates of two dollars per million input tokens and ten dollars per million output tokens. Each count multiplied by its rate, then summed, comes to about one point two cents. Input accounts for about one percent, and reasoning alone for about eighty-five percent. Adding reasoning as a separate line item would nearly double the estimate, which is wrong, since the output count already includes it. Cost, latency and quality therefore trade against one another, and extra reasoning or longer context earns its place when evaluation shows a better answer.

### Scene 10: What we established

*Run the claims question three times*

A language model generates probable text, so a confident answer remains unverified until we check it against a source of record. The model operates on tokens, and the context window bounds each call, with no state carried between calls and no guarantee that the model uses everything inside. Reasoning adds tokens and latency, and improves accuracy only on some tasks. Identical prompts can produce different outputs, even at temperature zero, and the provider bills every input and output token. One practice follows: run the claims question at least three times before relying on any answer. So far the model has only produced text, and the next video examines what changes when it can act on what it reads.

### Outro: Key principles

- Confidence is not evidence: A model generates probable text, whether or not it is true.
- Tokens set the limits: Tokens determine what one call can hold and what it costs.
- Reasoning has a price: Reasoning adds tokens and latency, and only sometimes accuracy.
- One run proves little: Outputs can vary between runs, even at temperature zero.

Known: The claims question. Unknown: Any model call.

A language model generates probable text, so confidence in an answer is never evidence that it is correct. Tokens determine what one call can hold and what it costs. Reasoning adds tokens and latency, and only sometimes accuracy. Outputs can vary between runs, even at temperature zero. We applied these principles to the insurer's claims question, and they hold for any model call in production. So we sample more than once, and price each call before relying on it.

---
