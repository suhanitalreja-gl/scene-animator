# Video script: Segment 6

How to test whether a Skill loads, follows its steps and holds up, and how to read a ten-case score honestly.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "SkillsBench" is read "skills bench". "HS" is said as letters, "H S".
- Percentages, counts and dates are written out in words, as spoken.

Pronunciation map (applied to the spoken text only):
- SkillsBench -> skills bench
- HS -> H S

---

## Segment 6: Ten Cases, One Skill
*Source: `Segment6_video.html`*

### Intro (the built-in voice)

Good to have you back. A client may always ask how reliable a new Skill is, and the only evidence we may have is one demonstration that went well. If we quote a number then, the client will plan around it as a promise. A small, deliberate test set gives a more honest answer. This video builds one with ten cases, runs it with and without the Skill, and shows how much the score can prove. The worked example is a freight broker whose Skill proposes customs codes for invoice items.

### Scene 1: Ten Cases, One Skill

*The Skill works in the demo and never opens for a colleague*

A Skill can pass every demonstration its author gives and still do nothing for the colleague who needs it. A Skill is a folder of instructions and supporting files that an agent loads when a request matches its description, so the agent decides something before it writes any answer: open the Skill, or carry on without it. When it stays closed, the agent still replies, fluently, from general knowledge, and nobody sees an error. Skill evaluation tests that whole sequence: whether the Skill loads, whether the agent follows its steps, and whether the results hold across cases and people. A demonstration covers one request, and its author also wrote the description, so the request is likely to match the description and open the Skill. So how do we test a Skill before other people depend on it, and how far can we believe the score?

### Scene 2: What this video covers

*Define the terms, run the tests, then fix what failed*

A score means something only when we know what the test covered, so we settle the terms and the cases before we read any result. We define two terms, the rubric and the should-not-load case. We test whether a Skill loads, whether the agent follows its steps, and whether results stay consistent. We build a test set of ten cases. We run it with and without the Skill, and read what ten cases can prove. Then we trace a failure to the file that caused it, and look at what the score leaves out once other people use the Skill.

### Scene 3: The checks that carry over

*Answer checks still apply, and a Skill needs two more tools*

Every check we apply to a model’s answer still applies when a Skill produces that answer. A gold test set supplies inputs whose correct outputs an expert has already settled. Precision and recall, counted fact by fact, show two errors: invented facts lower precision, and missing facts lower recall. A hallucination check traces each claim back to the input. All three inspect the finished answer. A Skill can go wrong before that, for example by never loading, so we add two tools. The first is a rubric: a written list of criteria, each marked pass or fail. It can cover how the agent did the work as well as the answer it gave. The second is the should-not-load case: a request outside the Skill’s job, where the correct behaviour is to stay closed. Consider a freight broker whose agent uses a Skill to propose a six-digit customs code, called a Harmonised System code or HS code, for each item on an invoice. A licensed broker reviews every proposal. The answer checks tell us whether the code is right. They cannot tell us whether the Skill took part at all, and we have to establish that first.

### Scene 4: Three questions before the answer

*Did it load, were the steps followed, does it hold up*

We ask three questions before we judge any single answer. If the Skill fails one of them, even a correct answer tells us little about it. The first is whether the Skill loaded. The agent decides that from the name and description, so a request in different words can leave the right Skill closed. The second is whether the agent followed the required steps. If the agent skipped a check and was still correct, that was luck, and the next answer may be wrong. The third is whether the Skill holds up across different cases, repeated runs and different people, since model output varies and so does the way people ask. Take one invoice at the freight broker. The Skill opens. The agent applies the classification rules and flags a lithium battery as hazardous. Then a second clerk sends the same invoice with a looser request, and we look for the same code. One correct code cannot answer all three questions, so we need a set of cases chosen on purpose.

### Scene 5: Ten cases, three kinds

*Five typical, three edge, two that should stay closed*

Even a small test set needs three kinds of cases, because each kind catches a failure that the other two miss. Typical cases show whether the Skill does its everyday job. Edge cases bring missing fields, conflicting details and unusual combinations, which the written instructions often do not cover. The should-not-load cases catch the opposite problem: a Skill that opens for every request and interferes with unrelated work. Ten is a starting size, small enough to rerun after each change and large enough to expose an obvious failure. We can split it into five typical, three edge and two should-not-load. One pass may be chance, so we run each case three times, and a case passes only when all three runs do. For the freight broker, five ordinary invoices list electronics and textiles. The three edge cases are a kit with several components, a device with a lithium battery, and an invoice in mixed currencies. The last two requests concern warehouse staffing and fleet maintenance, and the Skill should stay closed for both. With the cases chosen, we can decide what counts as a pass.

### Scene 6: The same ten cases, run twice

*Pass or fail per criterion, with and without the Skill*

A pass has to mean the same thing whoever marks it, so each criterion in the rubric names something observable. Anyone can answer yes or no to “the code has six digits”. Reviewers can disagree about “good classification”, because it does not say what to check. A script settles the mechanical criteria, and an expert judges the rest. A model can grade too, but one from the agent’s own model family may miss the same mistakes, so an expert checks a sample of its marks. The total means little alone, because the agent can pass some cases without the Skill. So we run the same ten without it, and the difference shows what the Skill adds. In SkillsBench, a benchmark of eighty-seven tasks published in February twenty twenty-six, curated Skills raised the average pass rate from thirty-three point nine percent to fifty point five. A single Skill may do better or worse than that average, so we measure our own. Suppose the freight broker’s agent passes five cases alone and eight with the Skill. Four failed cases now pass, and one that passed now fails, because the Skill wrongly opened for the fleet maintenance question. The total hides that loss, so we compare case by case before asking how far to trust the eight.

### Scene 7: What eight out of ten proves

*Ten cases are too few to show the true pass rate*

Eight out of ten sounds like eighty percent reliable, and ten cases cannot support that reading. In a sample this small, chance moves the score a long way. Across all its work, the Skill has a true pass rate that we cannot see. Eight passes tell us, with ninety-five percent confidence, only that it lies between about forty-four and about ninety-seven percent. The Skill could be failing more than half its work, or almost none of it. Even a perfect score leaves doubt: a Skill that passes ten out of ten could still have a true pass rate as low as sixty-nine percent. The gain from five to eight is a promising sign, and it needs more cases to confirm it. The arithmetic also assumes cases drawn at random from real work. We chose ours by hand, so even that range is a rough guide. So ten cases can expose a Skill that is badly broken, and they cannot establish that one is reliable. We tell the client the count, eight of ten cases, and leave the percentage out, because it sounds too certain. The two failures are worth more than the total, because each one leads to something we can fix.

### Scene 8: From a failed case to the file to fix

*Find the cause, change one file, rerun every case*

The symptom of a failure tells us which part of the Skill to open first. When a Skill stays closed or opens for the wrong request, we read the description, since the agent uses it to decide. When a step goes missing, we read the instructions, where the step may be lost in a long paragraph. A wrong fact leads to the reference files, which may be out of date or contradict each other. A wrong format leads to the examples, because the agent copies the format it sees there. These are only the first places to look, because a failure can have more than one cause. We make one change at a time, then rerun all ten cases, because a change that repairs one case can break another. At the freight broker, the kit failed when the agent gave every component its own code, and the reference files had no rule for kits. We add the rule and run all ten. The fleet maintenance failure leads to the description, which offered help with “anything in freight”. We narrow it to customs codes and run all ten again. The full rerun shows whether a fix broke a case that used to pass. It tells us nothing about a request that nobody thought to include.

### Scene 9: What the author cannot see

*Test cases are visible, and daily use is hidden*

Once colleagues have the Skill, most of its runs happen where its author cannot see them. The author does not know how often people use it, which requests failed to open it, or how heavily people edit what it returns. A model update can also change its behaviour without raising an error. Observability would show this by logging every run, and a shared folder does not provide it. Until that logging exists, two habits supply partial evidence. The first is regular feedback on when the Skill stayed closed and what people had to correct. The second is the spot check: the author asks colleagues for a few real runs on a schedule, including runs nobody complained about, since people often repair a poor result and move on. Suppose a spot check at the freight broker finds a clerk who asks for a “tariff line”. Every case meant to open the Skill said “customs code”, so the test never showed that the Skill stays closed when someone says “tariff line”. That wording joins the test set, with an invented invoice, because client data stays out of test files. The rubric score is an indicator of how the Skill performs in real use, and each case we add from real use brings the test set closer to what people ask.

### Scene 10: What the ten cases tell us

*Test it, compare it, repair it, and read the score with care*

Loading comes first, because an answer given while the Skill stays closed tells us nothing about the Skill. Ten cases of three kinds cover everyday work, awkward inputs and the requests to ignore. Running them with and without the Skill shows what it adds. The score is an indicator: a low score can show that a Skill is broken, and a high score does not prove that it is reliable. After a failure, we fix the file behind it and rerun all ten. Before you write the eight cases where your Skill should work, write the two where it should stay closed. They force you to decide where its job ends. The same boundary matters when a client lists the processes they want to automate, because only some of that work fits a Skill.

### Outro: Key principles

- Check loading first: If the Skill never opened, the answer tells us nothing about it.
- Three kinds of case: Cover typical work, awkward inputs and requests the Skill should ignore.
- Run without the Skill too: The same cases without the Skill show what the Skill adds.
- Fix, then rerun all: Change the file behind a failure, then run the whole set again.

Known: Customs code Skill. Unknown: Any shared Skill.

The first check on any shared Skill is whether it loads at all. The test cases cover typical work, awkward inputs, and requests the Skill should leave alone. We run them with the Skill and without it, to see what it adds, and after any fix, we run the whole set again. The freight broker's customs codes gave us one set, and the same method fits any Skill a team shares. We can now tell a client what a score shows, and what it leaves open.

---
