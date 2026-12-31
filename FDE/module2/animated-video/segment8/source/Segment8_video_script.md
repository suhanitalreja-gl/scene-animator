# Video script: Segment 8

Map a process as it runs today, measure it, and agree a target before building.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "KPI" and "CRM" are read as letters, "K P I" and "C R M". "FDE", "ML" and "AI" are also read as letters.
- Numbers, durations and percentages are written in words. The quoted complaints in the target scene are read plainly, without imitation.

Pronunciation map (applied to the spoken text only):
- KPI -> K P I
- CRM -> C R M
- FDE -> F D E

---

## Segment 8: Measure Before You Build
*Source: `Segment8_video.html`*

### Intro (the built-in voice)

Hello everyone. A team can deliver a system that works exactly as specified while the client's process stays as slow as it was. That is an expensive result, and it follows when nobody has measured where the time goes. In this video, we map a process as it runs today, separate working time from waiting time, and turn a complaint into a target that a client can sign. The worked example is an electricity network company and its requests for new connections.

### Scene 1: Measure Before You Build

*The cause everyone agrees on, and nobody has measured*

A client tells us that a process is slow because its staff take too long to read the documents. The explanation is plausible, and it describes work that a language model does well, so the obvious response is to build something that reads faster. Nobody has measured the process, however, which means the cause is still a guess. Building on a guess is expensive, because the system can work exactly as designed and leave the turnaround where it was. The discipline that prevents this is process mapping: we draw the work as it runs today, measure it, and agree what will count as an improvement. So how do we find where the time goes, and settle on a target, before we build anything?

### Scene 2: What this video covers

*From a guess to a signed target*

Replacing that guess with a measurement takes five pieces of work, and each one depends on the one before it. We define four terms as we need them: current state, hand-off, lead time and waiting time. We map the steps of the process and the data source behind each step. On that map, we mark where a Skill fits. Then we measure a baseline and set a target, because a target with no starting point cannot show progress. Finally, we write the problem statement that the client signs.

### Scene 3: Start from the current state

*Question each step before making it faster*

Every process carries the assumptions of the time in which it was designed. Clients usually ask a Forward Deployed Engineer, or FDE, to improve a process that already exists, and its steps often predate language models. They reflect what people and software could do at that time. One person retypes a letter because no system could read it, and a second person checks the typing. Redesign means questioning each step before making it faster. We ask whether the step still needs to exist, who or what should carry it out, and what the next step needs from it. The reason is practical: a model added to one step speeds up only that step. Every other step, and every pause between steps, takes as long as before. To answer those questions, we first need to know the current state. The current state is the process as it actually runs, including its queues, its workarounds and the work that is sent back. A procedure manual describes how the work should run, and the two often differ. We redesign from the current state, so our first job is to draw it.

### Scene 4: Map the work as it runs

*Steps, hand-offs, waits, manual checks and data sources*

A current-state map records the steps, the hand-offs, the waits, the manual checks, and the data source behind each step. A hand-off is the point where work passes from one person, team or system to another. We mark every one, because that is where work tends to wait and information tends to get lost. We name the data source because a step with no known data can be neither measured nor automated. No single input gives us the whole map. Documents describe the intended process, interviews tend to leave out the waiting, and logs miss the calls and emails. We therefore combine all three, and walk a few logged cases through with the people who handled them. Consider an electricity network company that receives requests for new connections. One team logs each request in the customer relationship management system, or CRM. A second checks the application documents by hand. Engineers assess capacity in the network model, a commercial team prepares the quote from the price list, and a manager approves it by email. The request passes four hand-offs, and it waits at every one.

### Scene 5: Mark where a Skill fits

*One run finishes the step, and a person reviews it*

With the map drawn, we can mark the steps that suit a Skill, the folder of instructions and reference files an agent loads for one kind of task. The test has two parts: one-shot execution, where a single run takes the step from complete input to finished output, and a person who reviews the result. A step fails the test when it must pause for an approval, a missing document or another team, because the run then ends with nothing finished to review. A step with fixed rules, such as copying fields between systems, also stays unmarked, since ordinary code runs it the same way every time. On the connections map, the document check passes, because the application and the checklist are both available at the start, and the team that checks by hand can review the result. Drafting the quote passes too, once the engineers have a capacity result. Chasing an applicant for a missing site plan fails, because it needs a wait, and the approval stays with the manager. The marks tell us where a Skill could work. Whether it would shorten the process is a separate matter, and it takes a measurement to settle.

### Scene 6: Measure the baseline

*Separate the time worked from the time spent waiting*

A baseline is the measured performance of a process before anyone changes it, and it covers time, cost and errors. Time needs three terms. Lead time runs from the moment a request arrives to the moment it is finished. Touch time is the part in which someone is working on it, and waiting time is the rest. We separate them because they need different remedies. Better tools reduce touch time, while waiting time falls only when the next person picks up the work sooner. Suppose a typical connection request takes a hundred and fifty minutes of work across its five steps. Between the steps it waits four times, for one, three, four and two working days. That makes ten working days, or eighty working hours. The lead time is eighty-two and a half working hours, and about three percent of it is work. For cost we count the staff hours per request, and for errors we count the share of requests sent back. A real baseline covers many requests, so we report the median and the ninetieth percentile, because a few very long cases distort an average. We count open requests separately, since the slowest requests may still be unfinished, and figures from finished requests would miss them.

### Scene 7: Faster reading barely helps

*One change saves minutes, the other saves days*

The client blamed slow reading, and the baseline shows that most of the delay is waiting. Suppose a Skill halves the document check, from thirty minutes to fifteen. The request still takes more than eighty-two working hours, and the applicant notices nothing. Now suppose the four-day wait before the quote drops to one day. Three working days disappear, close to thirty percent of the lead time, and nobody has worked any faster. The faster check may still be worth building, because it frees staff time. It cannot deliver the shorter turnaround the client asked for. When most of the lead time is waiting, the queues decide how long the process takes.

### Scene 8: From complaint to target

*What we measure, its value today, and a target with a date*

Locating the delay is a start, and a complaint becomes a measurable problem once we name three things. The first is what we measure. The second is where it stands today, which is the baseline. The third is where it needs to be and by when, which is the target key performance indicator, or target KPI. Each part prevents a dispute. Without the measure, two people can judge the same result differently. Without the baseline, nobody can show an improvement. Without the date, nobody can say that the target was missed. The same three parts work for complaints about time, quality and cost, as three examples with illustrative figures show. “Expense approvals take forever” becomes a target: an approval takes five days today, and it should take two days by the end of the quarter. “Our invoices are full of mistakes” becomes: eight in a hundred need correction today, and the target is two in a hundred within six months. “Onboarding a supplier is too expensive” becomes: each one takes six staff hours today, and the target is three hours by year end. Each statement can now be checked, which means a client can agree to it.

### Scene 9: The problem statement

*Written down, and signed before anything is built*

The agreement belongs in a short document called the problem statement, which says what is wrong, how big it is, and what the target is. A good target also carries a guardrail measure, a second figure that must not get worse, because a team can easily go faster by doing the work less carefully. The last part is sign-off: written agreement to the baseline and the target from the sponsor, the person at the client who is accountable for the result. We obtain it before anyone starts to build, because otherwise people can change what counts as success once the work is done. For the electricity company, the statement might run as follows. Applicants wait too long for a connection quote. A typical request takes just over ten working days, and about three percent of that is work. The target is under eight working days by the end of the quarter. The share of requests sent back does not rise. The sponsor signs and dates it. The statement does not say that the solution must be a Skill, so the team is free to shorten a queue first.

### Scene 10: What to settle before building

*Draw it, measure it, agree it*

A process has to be drawn as it runs before anyone can say what is wrong with it. The map shows which steps a single run could finish and a person could review, and those are the candidates for a Skill. Separating work from waiting then shows whether a faster step would shorten the turnaround at all. A target adds a value to reach and a date, and the sponsor signs the baseline and the target before anyone chooses what to build. One finished request is enough to begin. Ask for its timestamps, set them along the map, and count the hours in which nobody touched it. Making a step faster does not reduce those hours, however good the tool we build for that step.

### Scene 11: What each of us can now do

*One takeaway for each reader*

A team can reuse expert know-how when we write it down as a Skill, test the Skill and limit what it can do. The Skill is worth building only when someone has measured the process and shown that it would help. A developer or software engineer moving into client-facing work can now turn an expert’s unwritten judgment into a Skill that a teammate can run. A data, ML or cloud engineer adding agentic AI to their stack can test whether a Skill loads and holds up, and enforce its limits in the runtime. A solution architect or technical consultant who still codes can map a process, measure its waiting time, and agree a target before anything is built.

### Scene 12: One thing to remember

*Find where the time goes before you choose what to build*

A request that sits in a queue for three days still waits three days, whichever model we use. Look at the queue first.

### Outro: Key principles

- Map it as it runs: The map records steps, hand-offs, waits, checks and data sources.
- Split work from waiting: A baseline measures touch time and waiting time before any change.
- Give the target a date: A target KPI names the value to reach and when to reach it.
- Sign before building: The sponsor agrees the baseline and the target in writing.

Known: Connection requests. Unknown: Any slow process.

First we map the process as it runs today, hand-offs included, and name the data source behind every step. The baseline separates touch time from waiting time, because each of them needs a different remedy. A target KPI adds the value to reach and the date, and the sponsor signs before anyone starts to build. All of this came from requests for new electricity connections, and it applies to any process where work sits in a queue. With a signed baseline, the client can check the result.

---
