# Video script: Segment 8

Why a fluent output needs a statement-by-statement check, how a gold set and atomic facts give that check a fixed key, how fact-level precision and recall come out of one ledger and must be read together, and why a gold set is only a sample.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal; give the arithmetic lines room.
- No proper noun needs respelling; "Amherst" is read with a silent h. "Precision", "recall" and "ledger" are standard words.
- Fractions are spoken as "three of five". Percentages in words, "sixty percent". Dates in spoken form, "April twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- read fluently -> reed fluently
- read precision and recall -> reed precision and recall
- we read together -> we reed together

---

## Segment 8: Building a Gold Set
*Source: `Segment8_video.html`*

### Intro (the built-in voice)

Hi everyone. A triage model can return well-formed, confident output that misreports what a customer ticket says, and nothing in the formatting marks the error. Routed downstream, it can send a billing dispute to the wrong queue. Fact-level evaluation addresses this. We build a gold set of vetted facts, score each statement against it, and read precision and recall together. This video applies the method to a support ticket from an online retailer.

### Scene 1: Building a Gold Set

*A well-formed output, and no signal of which claims hold*

A model's output can parse cleanly, read fluently and still carry wrong statements. Schema validation confirms the structure, and the confident phrasing is identical across correct and incorrect claims. Any downstream system or reader that acts on the output inherits those errors. Evaluation has to separate plausibility from correctness. The first describes form and tone. The second asks whether each statement is true and supported by evidence we hold. So the engineering question is this: how do we measure which statements in an output are right?

### Scene 2: What this video covers

*A fixed reference, two metrics, and their limits*

Measuring that takes a few steps, and each one depends on the one before it. First we define the terms: gold set, atomic fact, precision and recall. Then we score one model output from customer support, statement by statement. Next, we read precision and recall together and test what a high value on one of them means. Finally, we establish what a gold set cannot measure, since the set itself has boundaries.

### Scene 3: Looks right against is right

*Surface quality and correctness are separate measures*

Surface quality misleads, since the model produces it independently of factual accuracy. A language model generates likely next tokens, so supported and unsupported statements arrive with the same fluency. Fluent prose, tidy layout and a confident tone therefore measure presentation only. Correctness has three separate requirements. First, evidence we hold must support each statement. Second, when an agent acts through tools, we verify the resulting state as well as the text, since a model can report an action it never performed. Third, expert judgement confirms what automated scoring cannot decide. The distinction matters because a single output can mix supported and unsupported statements, and one overall rating averages them away. Evaluations of cited answers accordingly score fluency, correctness and citation quality as separate dimensions. Scoring statement by statement then requires a fixed reference to score against.

### Scene 4: A gold set and its atomic facts

*A versioned key of vetted answers, split into atomic facts*

We call that reference the gold set, a versioned sample of inputs, each with a reference answer vetted by domain experts and instructions for scoring. Versioning keeps scores comparable across runs. The sample should cover routine cases, difficult cases and cases with no determinable answer, with reviewers agreeing each answer and its evidence. The reference stays out of the model’s input, since leaked labels inflate the score. Each reference answer then decomposes into atomic facts, statements small enough to verify independently. The granularity matters because one sentence can hold two facts, and an output can capture one and miss the other. As with the IT service desk, the task is ticket triage, here on an illustrative support ticket for an online retailer. The customer writes that the order arrived nine days late, one of two mugs is cracked, the customer sees two charges, and they want to return the cracked mug. A triage model must classify the ticket across delivery, payments and returns, recording each issue raised. The reference answer holds four atomic facts: late delivery, damaged item, duplicate charge and return request. Reviewers also confirm that the ticket gives no order number. That observation stays outside the key.

### Scene 5: Scoring one output in a ledger

*A verdict for every statement, a mark for every gold fact*

With the key fixed, we score an output one statement at a time. The record is a ledger: every statement the output makes, with a verdict of supported or unsupported and a short reason. The reason makes each verdict auditable, so a second reviewer can reproduce or dispute it. Suppose the triage model returns five statements. The first, that the delivery was late, is supported. The second says a payment failed, but the ticket reports two charges, so the verdict is unsupported. The third, that the customer wants to return a mug, is supported. The fourth says the ticket gives no order number, and the checked observation supports it. The fifth says the retailer has issued a refund, which nothing in the ticket shows, so it is unsupported. Against the four gold facts, the output captures the late delivery and the return request. The damaged item and the duplicate charge are missing. Precision is correct facts stated divided by all facts stated, where correct means supported: three of five, or sixty percent. Recall is gold facts captured divided by all gold facts: two of four, or fifty percent. Precision penalises unsupported statements, and recall penalises omissions. Across a whole gold set, we total these counts over every ticket.

### Scene 6: Two scores, read together

*A shorter output can raise precision by saying less*

The two scores capture different failure modes, so optimising one alone can degrade the output. Precision covers only what the model said, so a model can raise it by saying less. Recall is the measure that exposes omissions. We therefore report both, and neither one alone establishes that an output is acceptable. The triage ledger shows the effect. Remove everything except the two statements that captured gold facts, the late delivery and the return request. Precision rises to two of two, a hundred percent. Recall remains at two of four. The shorter output has perfect precision and never mentions the duplicate charge or the damage. Researchers at the University of Massachusetts Amherst and the University of Maryland examined six models in April twenty twenty-six. In long-form answers, they reported substantially better precision than recall overall, although one benchmark mostly showed the reverse. Now repair the output: add the damaged item and the duplicate charge, keep the order number observation, and delete the failed-payment and refund claims. It scores five of five and four of four on this one ticket. The cause of the double charge remains unknown, since the score only covers what the ticket contains.

### Scene 7: A gold set is a sample

*A high score covers the sample, and the gaps stay unchecked*

Every score so far describes performance on the cases inside the gold set, while production sends the system every input users produce. Two effects separate the sample from that population. The first is a coverage gap: a relevant type of case the sample never included. The second is distribution shift: the mix of live inputs moving away from the mix we sampled. A high score therefore demonstrates performance on the sample and establishes nothing about the cases outside it. Researchers at Dartmouth College tested a hundred and ninety-two prompt shift settings across time, user group and geography. Their April twenty twenty-six paper reports large performance drops even under moderate shifts. In support triage, a gold set holding only late delivery tickets can score well and reveal nothing about disputed charges. A sale period or a new returns policy can also change the ticket mix. We respond by adding the missing case types with vetted references, and by reporting misses by category: delivery, returns, payments and untested. Listing the untested category makes the limit of the evaluation explicit.

### Scene 8: What we established

*Four points, in the order we built them*

Reliable evaluation starts from treating every output as a set of individual claims, each of which needs its own support. A versioned gold set of vetted atomic facts, withheld from the model, gives those claims a stable reference. The ledger then yields precision and recall, which we read together, since a terse output can score perfectly on one while omitting required facts. Since the set is a sample, coverage gaps and distribution shift bound what any score can claim. In practice, include an untested line in every evaluation report, even when it is the longest one. What remains are the confident statements the gold set never covered, which is where the next video starts.

### Outro: Key principles

- Check every statement: A fluent output is a set of statements, and each needs its own support.
- Keep a vetted key: A gold set holds vetted atomic facts, withheld from the model.
- Read both scores: A short output can reach full precision and still miss half the facts.
- A set is a sample: A high score leaves the cases outside the set unchecked.

Known: One support ticket. Unknown: Any model output.

Fact-level evaluation treats an output as separate statements, and each one needs its own support. A gold set stores vetted atomic facts, withheld from the model. We read precision and recall together, because a terse output can score well on one and poorly on the other. A high score covers the sampled cases only. We scored a single support ticket, and the same ledger applies to any output with checkable claims. Each statement gets a verdict, and each omission gets counted.

---
