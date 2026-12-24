# Video script: Segment 7

How a Forward Deployed Engineer separates a client's symptom from its causes, structures the discovery interview, maps the answers to Goal, Context and Success, and uses a model to sharpen the questions.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "FDE" is read "F D E", only after "Forward Deployed Engineer" has been said in full. "COO" is read "C O O", after "chief operating officer". "KPI" is read "K P I" and "KPIs" "K P Is".
- "meta-prompting" is read "meta prompting". "ReqElicitGym" is read "Rek Elicit Gym". "Five Whys" is two plain words.
- Years and dates are spoken in full ("twenty sixteen", "March twenty twenty-five"). Numbers in words. GCS is never spoken; say Goal, Context and Success.

Pronunciation map (applied to the spoken text only):
- FDE -> F D E
- COO -> C O O
- KPI -> K P I
- KPIs -> K P Is
- meta-prompting -> meta prompting
- Meta-prompting -> Meta prompting
- ReqElicitGym -> Rek Elicit Gym
- Read these -> Reed these

---

## Segment 7: Discovery as Meta-Prompting
*Source: `Segment7_video.html`*

### Intro (the built-in voice)

Hi everyone. A client reports slow claims and asks for an AI solution this quarter. Building immediately carries a specific risk: the delay may originate in a part of the process nobody examined, so the release succeeds technically while complaints continue. Discovery addresses this by testing causes before any code is written. In this video we apply it to an insurer's claims delay, separating symptom from root cause and turning interview findings into a prompt.

### Scene 1: Discovery as Meta-Prompting

*Finding the cause before building anything*

A client reports that a process is too slow, and within minutes the discussion turns to models, platforms and vendors. The complaint is a symptom, and the discussion treats it as though it named the cause. A solution aimed at the wrong cause leaves the delay in place, however well we engineer it. The discipline that guards against this is discovery, and a language model can assist with it. How do we establish what is causing the problem before anyone builds anything, and turn those findings into a prompt?

### Scene 2: What this video covers

*Five pieces of work, in the order the work runs*

Answering that question takes five pieces of work, ordered so that each one supplies the input to the next. First, we define discovery, symptom, root cause, the Five Whys, the key performance indicator or KPI, and meta-prompting. Second, we separate a client’s symptom from the competing causes that could explain it. Third, we structure the interview by deciding whom to ask and what evidence to request. Fourth, we map the answers onto Goal, Context and Success. Finally, we use a model to draft questions and identify gaps.

### Scene 3: The discovery mindset

*Find what is true before building*

All five depend on an accurate problem definition, and establishing one is our first responsibility in an engagement, the period of work with one client. A Forward Deployed Engineer, or FDE, works alongside the client’s teams and specialists to solve the underlying problem, which may differ from the stated one. Discovery is the work of establishing what is true before building: questioning assumptions, observing the process and testing explanations. The FDE investigates and builds, while the process owner, who is accountable for how the work runs, retains the business decision. That division holds because the owner remains accountable for the process after the engineer leaves. The scope of the FDE role also varies considerably between employers. Three questions establish which version applies: who owns the client relationship, whether the engineer builds or mainly advises, and whether the work is on site, remote or both.

### Scene 4: Symptom and cause

*Every answer is a lead to test*

Discovery begins by separating two things that a problem statement often merges. A symptom is the observable effect that people report. A root cause is a condition that produces it, and one symptom can have several, so each candidate is a hypothesis until tested. Return to the mid-size general insurer whose chief operating officer, or COO, says claims are “too slow”. Complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. Long waits for documents could explain the complaints, and so could poor status updates. The Five Whys, a root-cause analysis technique from manufacturing, asks why repeatedly, putting each question to the previous answer. Each answer remains a hypothesis, five is never a required count, and a single causal chain can miss contributing causes. A walkthrough tests the answers by tracing one claim from first notice to decision. In an illustrative delayed file, documents were complete on day three, the decision came on day twenty-one, and no update went out between days four and eighteen. A comparable ordinary file closed in seven days with three status messages. Document collection does not explain this delay: the wait follows day three, and the missing updates may account for the complaint. Pain-point mapping, which locates where staff or claimants struggle, adds leads. Establishing the cause across all claims still requires comparable cases and a baseline, meaning the measured performance before any change.

### Scene 5: Structuring the interview

*Neutral questions, concrete examples*

An interview tests these hypotheses only when we plan its questions, so we structure it in three stages. First, we prepare by setting the objective, choosing participants and reading the existing process documents. Second, we conduct it with neutral, open questions that ask for specific cases, and follow up with “Where is that recorded?” Third, we confirm our understanding with the people who provided it. Each stakeholder receives a different opening question. We ask the COO, as the sponsor, which decision is due this quarter. We ask the claims handler to walk through the most recent slow claim, and the operations lead which events start and stop the clock. The complaints team separates late payments from missing updates, the data owner names the systems holding those events, and compliance states what the regulator asked. A leading question such as “How much time would AI save?” presupposes both the solution and the benefit. The neutral form asks what would change a decision, and how we would measure that change.

### Scene 6: From answers to a prompt

*A suspected cause stays a hypothesis*

The interview answers now need to become a specification the model can act on, and each has a defined destination. The suspected root cause informs the Goal, stated as something to test. The environment and constraints, including systems, rules, people and limits, form the Context. The client's KPIs define Success. Consider four hypothetical replies from the insurer. “We suspect a queue after documents arrive” yields a Goal: test whether waiting after receipt coincides with delayed status updates. “The service standard defines the intended route, and complaints come from escalated cases” yields Context that separates designed steps from reported experience. That Context also prevents projecting the escalated complaint rate onto all claims. “We care about time from complete file to decision” yields Success that names both events, the claim cohort and the data source. Where a timestamp is missing, the elapsed time stays unknown. “We have not agreed who signs off” becomes an open Success question about review ownership. The suspected queue remains a hypothesis, and the prompt must label it as one. A KPI also differs from a quality test on the written memo we ask the model to produce. The memo can pass review before any claim moves faster, so Success must state which of the two it checks.

### Scene 7: Meta-prompting in discovery

*The client confirms the measure*

We can also use a model to help build that specification, a practice known as meta-prompting. The term means using a model to draft or improve a prompt. In discovery, it extends to the interview questions whose answers feed the prompt, and it runs as a loop. The model drafts questions, we review and edit them, and then we put them to the client. The model then reads our notes, identifies gaps and uses the answers to refine the prompt. Its coverage has limits. In ReqElicitGym, a February twenty twenty-six benchmark, seven models interviewing simulated website clients elicited fewer than half of the unstated requirements. A simulation across one hundred and one scenarios cannot predict a particular interview with a COO, but it justifies treating generated questions as drafts. A practical instruction reads: “Read these de-identified notes. List unresolved terms, and propose a neutral probe for each.” If the model proposes “Why is the team late?”, we rewrite it as “When did this file first wait, if at all?”, which presumes neither fault nor delay. We then check for leading questions and missing stakeholders. The model can propose a measure, but only the client can confirm that it is the intended one.

### Scene 8: What we established

*Five ideas, in the order we built them*

Discovery establishes what is true before anyone builds anything, while the business decision stays with the process owner. A symptom such as slow claims can have several causes, and each answer remains a hypothesis until evidence supports it. Neutral questions about specific cases avoid presupposing the solution. The suspected cause then shapes the Goal, constraints form the Context, and the client’s KPIs define Success. A model drafts questions and identifies gaps, and the client confirms the measure. After each interview, mark which answers came with evidence and which came only with confidence. A model writes with equal fluency from either, so the next step is checking its output against known facts.

### Outro: Key principles

- Discovery comes first: Discovery establishes what is true before anything is built.
- Causes are hypotheses: One symptom can have several causes, and each needs evidence.
- Answers fill the prompt: Cause informs Goal, constraints form Context, and KPIs define Success.
- The client confirms: A model drafts questions and finds gaps; the client confirms the measure.

Known: Insurer claims delay. Unknown: Any client problem.

Discovery establishes what is true about a problem before anyone commits to building a solution. One symptom can have several causes, so every answer is a hypothesis that neutral questions about specific cases help test. The suspected cause informs the Goal, constraints form the Context, and the client's KPIs define Success. A model drafts questions and finds gaps; the client confirms. We applied this to an insurer's claims delay, and the same method transfers to other client problems. The build then starts from an agreed problem and measure.

---
