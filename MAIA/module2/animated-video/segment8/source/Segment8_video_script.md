# Video script: Segment 8

How to build a citation checker step by step, measure it with planted wrong citations, and decide what happens to the claims it cannot confirm.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "Eval" is read "EE val", and "evals" is read "EE vals".
- Numbers and percentages are spoken in words. The year is read "twenty fourteen".

Pronunciation map (applied to the spoken text only):
- eval -> EE val
- Eval -> EE val

---

## Segment 8: Testing the Citation Checker
*Source: `Segment8_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent can write a report with a link beside every sentence, and some of those links may lead to pages that say something else. A checker can open each source before the report goes out. If nobody has tested the checker, a wrong claim can still reach the person making the decision. In this video we build a citation checker, test it with wrong citations planted in saved sustainability reports, and decide what happens to claims it cannot confirm.

### Scene 1: Testing the Citation Checker

*Reports go out faster, and nobody knows what the check misses*

A team adds an automatic check to the citations in its reports, and the reports start going out faster. Nobody has measured which wrong citations the check lets through. That matters because an agent can attach a working link to a sentence that the linked page does not support. If the check tests only whether the link opens, it will pass that sentence, and the reader will assume that someone has confirmed it. What this team needs is a citation checker, which reads the page behind each link before the report goes out. The checker is software too, so it makes mistakes of its own, and we have to find out which ones. So how do we build a checker we can measure, and what do we do with the claims it cannot confirm?

### Scene 2: What this video covers

*Build the checker, test it, then handle the claims in doubt*

We have to build the checker before we can test it, and test it before we can rely on it, so we take the work in that order. First, we define three terms, which are citation checker, guardrail and eval. Then we build the checker one step at a time, and read the few lines of code that hold those steps together. Next, we test it on earlier reports in which we have made some citations wrong on purpose. Finally, we decide what happens to a claim that the checker cannot confirm.

### Scene 3: One checker, two jobs

*It guards live reports, and we test it on stored ones*

A citation checker is a program that opens every source a report cites and decides whether that source supports the claim. We meet the same program in two situations, and each has its own name. When it runs on a live report, it is a guardrail, which means an automatic check that can stop a piece of work before it reaches anyone. When we want to know how well the checker performs, we run an eval. An eval gives a system cases whose right answers we already know, and scores how many it gets right. We need both, because the guardrail protects the reader, and the eval tells us how far to trust the guardrail. Consider a communications team that is about to release its company's annual sustainability report. The guardrail holds that report back when a cited page does not support its sentence. The eval runs the same checker over ten earlier reports, in which the team already knows the wrong citations, and counts how many of them it finds.

### Scene 4: Three steps for every claim

*Open the page, find the passage, then judge what it supports*

Inside that checker, every claim goes through three steps, and each step can stop it for a different reason. First, code opens the cited page, because a page that will not open cannot confirm anything. Second, code searches the page for the passage that the report quotes. If the passage is missing, the citation probably points to the wrong place. Third, a model reads the claim and the passage together, and judges whether the passage supports the claim. Code can match words, and it takes a model to compare meanings. The model also goes last because it is the step that costs money, so it reads only the claims that have passed the first two. A claim that passes all three steps is confirmed. In the sustainability report, suppose one sentence says that the company recycles sixty percent of its packaging. The cited page opens, and the quoted passage is there. But the passage gives sixty percent for cardboard alone, so the third step stops the claim. The first two steps show that the passage exists, and the third shows whether it agrees with the report.

### Scene 5: The checker in ten lines

*Four possible answers, and each one tells us what to do next*

Those three steps fit in about ten lines of code, and the code can give four different answers. It receives a claim, the address of the source and the quotation from the report. It tries to open the page, and if the page will not open, the answer is unreachable. That says nothing about the claim itself, which may still be true. Next, it looks for the paragraph that contains the quotation, and if there is no such paragraph, the answer is passage missing. Then a model judges whether that paragraph supports the claim, and if it does not, the answer is unsupported. Only a claim that gets past all three tests comes back as confirmed. We keep the three failures separate because each needs a different repair. An unreachable page needs a working link, a missing passage needs the right page, and an unsupported claim needs a corrected sentence. The technical lead also chooses the size of the judging model. A small model is cheap enough to check most claims, and a larger one is worth its price where a missed error would be costly.

### Scene 6: Wrong citations, planted on purpose

*We can count what the checker misses only if we know the answers*

Once the checker runs, we need to know how much it misses. A live report cannot tell us, because nobody knows how many of its citations are wrong. So we make the errors ourselves. We begin with a saved run, which is a stored copy of a report the agent wrote, together with the pages it read. An agent can write a different report each time, even for the same request, so stored copies give every version of the checker the same test. In each saved run we make some of the citations wrong, and we write down which ones. Those are planted citations. We leave the rest correct, because otherwise a checker that rejected everything would earn a perfect score. Suppose the communications team takes ten saved reports with seven citations each. In each one it plants three wrong citations and leaves four correct, which makes thirty wrong and forty correct. The wrong ones come in three kinds, ten of each. Some point to the wrong page, some have a changed number, and some reverse the meaning of the source. Then all ten reports go back through the checker.

### Scene 7: What the first score shows

*Count each kind of error, and count the false alarms*

A single total would tell us how many errors got through, and it would hide which kind they were, so we count each kind separately. We also count false alarms, which are correct citations that the checker rejects. Each one wastes a reviewer's time or takes a true claim out of the report. In our case, the checker catches all ten wrong pages, nine of the ten changed numbers and only five of the ten reversed meanings. That makes twenty-four of thirty, with three false alarms among the forty correct citations. Reversed meanings are the hardest kind because the words still match. The source might say that water use did not fall at two sites, and the planted sentence says that it did. A judging model can mistake those matching words for support. So the team changes the model's instructions, and the model must now write down what the source says before it decides. On the same ten reports, the checker now catches all ten wrong pages, all ten changed numbers and eight of the ten reversed meanings. That is twenty-eight of thirty. The team also counts the false alarms again, since a stricter judge can reject more correct citations.

### Scene 8: What a perfect score cannot tell us

*Planted errors test only the mistakes we thought of*

Twenty-eight of thirty sounds like a measure of how safe our reports are. What it measures is how well the checker finds the three kinds of error we thought of planting. Even thirty of thirty would say nothing about a kind we did not think of. Software testers know this limit, because they plant faults in a program to see whether their tests catch them. In twenty fourteen, a software testing study compared the faults that testers commonly plant with more than three hundred and fifty real ones. The planted faults were a useful guide, yet twenty-seven percent of the real faults had no link to any of them. The study covered software faults, so its figure is only a comparison here. Now suppose a live report cites a page that someone edited after the agent read it. The quotation is still there, so the checker confirms the claim. Further down, a new correction withdraws the figure, and nobody had planted an error like that. We add each new failure to the planted ones, and a person keeps opening some live citations by hand.

### Scene 9: When a claim stays unconfirmed

*The stakes decide whether we remove it, flag it or hand it back*

However well the checker scores, some claims will come back unconfirmed, and we need a rule for them. Such a claim may still be true, since its page may need a login or fail to load. We have three choices, and the right one depends on how much the reader will rely on the claim. We remove it when the report loses little without it. We flag it when readers can still use it with care, and the flag tells them why the check failed. We hand it back to a person when a decision about money, law or a customer rests on it. If we deleted it, the people who most need to know would never learn that we could not confirm it. Suppose the checker cannot open the page behind one figure in the sustainability report. If it sits in a photo caption, the team can remove it. In an internal draft, it can stay, with a flag. If customers and regulators will rely on it, a person has to find the source before the report goes out. The technical lead sets these rules before the first live report, so that nobody invents them at a deadline.

### Scene 10: What makes a checker worth trusting

*Three steps, a measured score and a rule for doubtful claims*

A claim is confirmed only when the checker has opened the source, found the passage and judged that the passage supports it. We learn how often the checker gets this right by planting wrong citations in saved runs, then counting the errors it catches and the correct citations it rejects. That score covers only the failures we thought of, so a person still opens some live citations by hand. When a claim stays unconfirmed, what the reader stands to lose decides whether we remove it, flag it or hand it back. After your next eval, read the errors the checker missed before you quote its score, because those errors show you what to change. Checking the citations is the last step in a research agent's work, which began with a question.

### Scene 11: What each of us can now do

*One idea, and a use for it in each role*

A research agent's answer is only as good as the passages it was given, and only as trustworthy as the check made on its citations. If you work in a function such as finance, HR or operations, you can now write a research brief that sets limits on a question. You can also open the source behind any claim that a decision rests on. If you are a developer, an analyst or a data scientist, you can build an agent that answers from documents, and measure whether it found the right passage. You can also test the checker that guards its citations. If you lead the technical work or manage its delivery, you can decide which approach suits a question, what it will cost when people ask it many questions, and what happens to a claim that nobody can confirm.

### Scene 12: One thing to keep

*Read a little further than the quotation*

The next time a report looks finished, pick the sentence that would change your decision, open its source, and read one paragraph further than the quotation. That paragraph is where a condition or a correction may be.

### Outro: Key principles

- Open, find, judge: The checker opens the page, finds the passage and judges its support.
- Plant errors and count: Wrong citations planted in saved reports show what the checker misses.
- Count false alarms too: Rejecting a correct citation can cost the report a true claim.
- Let the stakes decide: We remove an unconfirmed claim, flag it or hand it back to a person.

Known: Sustainability report. Unknown: Any cited report.

A citation checker opens the page, finds the passage, and judges whether that passage supports the claim. We plant wrong citations in saved reports and count how many it catches. We also count the correct ones it rejects. When it cannot confirm a claim, the stakes decide whether we remove it, flag it or hand it back. Our example was a company's sustainability report, and the same steps suit any report that cites its sources. We can now say how many planted errors the checker catches.

---
