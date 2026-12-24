# Video script: Segment 9

Identifying and repairing hallucinations outside the gold set, then the module close and the landing.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Formal and direct.
- "HR" is read as letters, "H R". "LLM" is read "L L M". "ML" is read "M L". "AI" is read as letters.
- No figures or percentages are spoken; "March" is read as the month.
- Quoted sentences from the assistant's answer are read in the same voice, with a short pause before each.

Pronunciation map (applied to the spoken text only):
- HR -> H R
- LLM -> L L M
- ML -> M L

---

## Segment 9: Catching Hallucinations
*Source: `Segment9_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An assistant grounded in policy documents can still state a rule that none of them contains. An employee who acts on it may lose leave or pay for a trip, and the organisation inherits the dispute. Here we classify these hallucinations, verify claims against their sources, compare automated and human checks, and repair an answer before release. The worked case is an HR leave-and-travel policy assistant.

### Scene 1: Catching Hallucinations

*A fluent claim that no source supports*

A generated answer can pass every case in the gold set and still state, in production, something that no source supports. The gold set samples the inputs we anticipated, and users will ask questions outside it. The model writes the unsupported claim as fluently as the supported ones, so style offers no signal. This failure is called a hallucination. It takes several forms, and each calls for a different check. So the question for this video is practical. How do we detect and remediate unsupported claims that our evaluation never covered, before anyone relies on the answer?

### Scene 2: What this video covers

*Name it, check it, then repair it*

Detection depends on knowing which failure we are looking for, so the taxonomy comes first. First, we define hallucination and four working types: fabricated fact, wrong attribution, unsupported inference and outdated information. Then we verify a single claim against its source passage, which is the most direct check available. Next, we compare repeated runs, a model judge and a human spot check, including the failures each one misses. Finally, we remediate a draft answer before we release it.

### Scene 3: Hallucination and its four types

*Four kinds of unsupported statement, each with its check*

A hallucination is a generated statement presented as fact without adequate support, or in conflict with the available evidence. We use four working types, because the type determines the check. The first is the fabricated fact, an event or entity that does not exist, and we check it by searching for the original. Second, wrong attribution credits a claim to a source that does not contain it, so we open the named source. Third, an unsupported inference draws a conclusion without the premise it needs, so we ask for that premise. Finally, outdated information was once correct and now appears as current, so we compare effective dates. Consider an assistant that answers leave and travel questions from a company’s HR policy documents. Its draft says, “Unused leave carries over until the end of March.” A fabricated version would cite a circular that HR never issued. A misattributed one would credit the date to a travel policy that never mentions leave. An unsupported inference would treat frequent late approvals as a rule, and an outdated answer would quote a superseded leave policy. A statement can carry more than one label, and these categories imply nothing about frequency.

### Scene 4: Checking a claim against its source

*Verify the exact passage, or remove the claim*

All four types send us back to evidence, so verification against the source comes first. We locate the passage that supposedly supports the claim, and accept it only when five attributes agree. The entity identifies who or what the claim concerns. The date and the quantity must match exactly. The scope defines the population and period covered. The speaker is the party with authority to make the statement. A passage that fails on any one of these can look like support while supporting nothing. The same standard applies to citations. We require a locator for every claim, meaning the document and the position within it, and we open each one, since a citation can resolve to a real passage that does not entail the sentence. For the carry-over claim, we search the leave policy, the travel policy and the HR circulars. None of them states a carry-over deadline. We therefore remove the date from the answer and ask the policy owner for the governing rule. This procedure verifies one claim at a time, and production traffic generates thousands.

### Scene 5: Checks that sample and judge

*Each check catches something and misses something*

Verifying every claim by hand does not scale, so we add checks that sample and automate, and three are in common use. The first is self-consistency. We run the same prompt several times and flag claims that differ between responses, since a guessed detail tends to vary across samples. It misses systematic errors, which the model reproduces on every run. The second is LLM as judge, where another model grades each statement against a rubric at a volume no review team could cover. Judges show position bias, verbosity bias and self-enhancement bias, a preference for their own outputs. We therefore calibrate the judge against expert labels before relying on its grades. The third is a human spot check, in which a reviewer reads every high-impact statement in full and samples the remainder. It applies the most judgment, and it establishes nothing about the claims outside the sample. In the policy assistant, every run might repeat the same carry-over date, while no document supports it. We combine the three and report what remains unverified.

### Scene 6: Repairing the answer before release

*Ground, tighten, allow unknown, then review*

Once detection has located the gaps, remediation follows in four steps. First, we ground the response. The model answers only from the documents we supply and quotes the supporting passage for each claim, which makes verification direct. Second, we tighten Goal, Context and Success, so that Context lists the permitted documents and Success states what a reviewer will check. Third, we explicitly permit abstention, allowing the model to answer “I do not know.” Scoring on accuracy alone gives an abstention no credit, while a guess sometimes scores, so it favours a model that guesses. Finally, a reviewer applies a five-item checklist. Each material claim needs a source, locator, speaker and date, otherwise we mark it unknown. We check claims outside the gold set as well. We restate unsupported causes as hypotheses. We recompute precision and recall on the edited answer. An authorised reviewer resolves or accepts what remains. If the answer asserts that a travel claim failed for a missing receipt, we treat that cause as a hypothesis for the recorded rejection code to confirm. Grounding reduces unsupported claims without eliminating them, so review stays in the path.

### Scene 7: What we established

*From an unsupported claim to a reviewed answer*

An unsupported claim stated as fact is a hallucination, and its type determines which check we run. Verification against the source is the most direct check, and a passage counts only when entity, date, quantity, scope and speaker all agree. Self-consistency, a model judge and human spot checks extend coverage, and each leaves a residual risk that we report. We remediate before release through grounding, a tighter specification, permitted abstention and review, then score the edited answer again. A practical habit is to request a locator in the first prompt, so that every claim arrives with its evidence. That habit is one instance of a broader principle running through this module.

### Scene 8: What each of us takes away

*Value follows the goal we write and the evidence we check*

The principle connecting this module concerns where an agent’s value originates. An agent works toward whatever goal we give it, so the value of its output depends on the goal, context and success test we write, on what we learn from the client before writing them, and on the evidence we verify before anyone relies on the result. The application differs by role. A developer or software engineer moving into client-facing work can ask the questions that separate a symptom from its cause. A data, ML or cloud engineer adding agentic AI to their stack can explain model behaviour, and can choose between a prompt, a workflow and an agent. A solution architect or technical consultant who still writes code can score an answer fact by fact, and can state what remains unverified.

### Scene 9: One thing to keep

*One thing a reviewer could check*

All of this starts well before anyone reviews a draft. Ahead of the next client meeting, we write the success criterion first: the one thing a reviewer could check to confirm completion.

### Outro: Key principles

- Classify the failure: A hallucination is a claim stated as fact without adequate support.
- Verify the exact passage: A claim stays only when a passage matches it on all five attributes.
- Every check has blind spots: Self-consistency, model judges and spot checks each miss some errors.
- Remediate, then rescore: We ground the answer, permit abstention and score the edited version.

Known: HR policy assistant. Unknown: Any grounded system.

Hallucinations are claims stated as fact without adequate support, and their type determines the check. A claim stays only when a source passage matches it. Self-consistency, model judges and spot checks have blind spots, so we combine them. We then ground the answer, permit abstention, and score the edit again. We applied this to an HR policy assistant, and the same checks apply to any grounded system. That catches unsupported claims before release.

---
