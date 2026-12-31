# Video script: Segment 1

What a tested one-off prompt proves, how errors move through dependent steps, and what must stay fixed for a process to repeat.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "GCS" is read as letters, "G C S". "Skill" is a plain English word.
- Percentages in words. The year is read "twenty twenty-four".

Pronunciation map (applied to the spoken text only):
- GCS -> G C S

---

## Segment 1: Beyond a Single Prompt
*Source: `Segment1_video.html`*

### Intro (the built-in voice)

Hi everyone, and welcome to this section. As we've seen previously, a prompt can pass its test in the morning and still return a different answer in the afternoon, simply because a colleague typed it out from memory. A passed test only shows that one wording of that prompt worked on one use case. However, clients usually need the same work done across many such cases. This video follows a representative example of a fibre cut through a telecom operations centre, and shows what must stay the same for the work to repeat.

### Scene 1: Beyond a Single Prompt

*A test result holds only for the exact wording that was tested*

A prompt that passed its test can return a different answer if a colleague types the same request but in their own words. If another colleague were to try again in their own words, the team could now hold three different answers to the same question, each of them plausible. The model was the same every time. It was the wording which varied, and in such situations, often nobody recorded which version passed the test. This practice, something we can call “One-off Prompting”, where we write a request for the problem in front of us, check the reply and move on, may work well for a single question. In client work, however, several people will need to use the same request in many cases, and the answers from the model will often feed into another task. One passed test says very little about how the prompt will perform in such cases, where reusability and continuity are paramount. So what does a tested prompt prove, and what has to stay the same before a process can repeat?

### Scene 2: From one answer to a process

*Terms first, then the causes, then what to fix*

Both questions depend on precise terms, so we begin by defining a one-off prompt and a reusable process. We then follow one incident through a series of dependent steps, because client work rarely stops at the first answer. After that, we find out where ad-hoc prompting loses know-how as a request passes between people. Last, we test whether temperature zero fixes this variation, since it is often the first setting an engineer tries. With those causes established, we can name what a repeatable process has to hold constant.

### Scene 3: Context and Process Mapping

*What you will be able to do*

Making work repeatable for a client is the subject of Context and Process Mapping. You will be able to turn a tested prompt into a file that a team can review and reuse. You will package expert know-how as a Skill, a folder of instructions that an agent loads when a task needs it. You will share that Skill with a version, an owner and limits on what it can do, enforced by the system that runs it. You will evaluate it on ten cases, and state what ten cases can and cannot show. You will choose the business processes that suit a Skill, after counting what it costs and how long people spend checking its output. Finally, you will map how a client’s process runs now, measure it, and agree a target with the client before building anything.

### Scene 4: What one test proves

*One wording, checked on one problem*

A one-off prompt is a request written for one problem and judged on the reply it returns. If it’s a goal-oriented prompt, it can state its Goal, Context and Success, the pattern known as GCS, and its output can be tested with care. But the test still only covers one wording on one problem. A reusable process has to meet a wider standard: an acceptable result on each new case, whoever runs it and however often. One good reply obviously cannot show that, because a model may answer the same request differently on a second run, and a small change of wording can shift its accuracy. Consider, for example, the operations centre of a telecom company, where an engineer uses a prompt to read the network alarms after a fibre cut. If the reading is correct, we can assume the prompt worked for that one cut. However, every other cut remains untested. One-off prompts are, of course, still the right choice for a new, exploratory question that is unlikely to be a recurring one, because building a maintained process around such exploratory questions would cost more effort than it saves. However, there are often two signs that tell us that a one-off prompt is no longer enough. The first is that we keep running it, and the second is that another task uses the reply from this as input.

### Scene 5: A series of dependent tasks

*Each result becomes the input to the next task*

A client’s goal usually breaks into a series of smaller goals, and each one depends on the result before it. That dependence changes how errors behave. The output of one step enters the context of the next, and the next step treats it as fact. A mistake in one step is therefore passed on, and then the later steps can reason correctly and still give a wrong result, because they started from a wrong fact. From our previous example, let’s suppose our engineer handles the fibre cut in three steps. First, the model finds the failed node in the alarms. Next, it decides how severe the incident is by looking at the customers that node serves. Then it writes the dispatch note that sends a field crew to the site. If the first step names the wrong node, the second step judges the severity for the wrong customers, and the crew drives to the wrong building. The dispatch note is still well written, so nobody reading just that note would suspect a mistake. So that’s an example of how errors being passed on compound their cost. Client work of this kind needs an agent that can execute the whole series with a check between steps, and a prompt tested on one step says nothing about the rest. Even when each step looks solid on its own, reliability drops faster than most teams expect, and we can use simple arithmetic to estimate by how much.

### Scene 6: Reliability across five steps

*Ninety percent a step, multiplied five times*

When every step must be right for the overall result to be right, we multiply the success rates of each of the steps to get the likelihood of the overall sequence of steps succeeding. Take a series in which each step succeeds ninety percent of the time. After two steps, the series succeeds eighty-one percent of the time. After three it is about seventy-three, after four about sixty-six, and after five, only about fifty-nine percent. This is simplified arithmetic, and it assumes that the steps fail independently of one another. Real work departs from that assumption. An error left in the context actually makes later errors more likely, while a check between steps stops some of these errors from spreading. Even so, the estimate shows that a series is likely to succeed less often than any single step in it. If we only test each prompt alone, we’re expecting too much from the series as a whole. In the telecom example, if each of our three fibre-cut steps also succeeds only ninety percent of the time, at least one would go wrong in more than one incident out of four. And that calculation is generous in assuming that each step succeeds at the same rate every time, which may not be true when each person writes their own sub-optimal version of the prompt.

### Scene 7: Why ad-hoc prompting does not scale

*People rewrite the prompt, and their fixes are lost with the chat*

Ad-hoc prompting means that each person writes the request again for each case, and it fails to scale for three reasons. The first is the rewriting itself. A prompt typed from memory is a new prompt, and nobody has tested its wording. The second is that different people get different results. Each of them includes the rules they happen to remember, and the model has only those rules to apply. The third is lost know-how. The correction that finally made a prompt work stays in one chat history, where no colleague can find it, review it or improve it. When those chats close, that know-how is gone, and the rest of the team works without it.

### Scene 8: What temperature zero changes

*The same prompt can still give a different answer*

Temperature zero is the setting that tells a model to choose its most probable token every time. When temperature has been set to zero and the wording of the prompt is kept fixed, it is reasonable to expect the same answer when the same prompt is run every time, because the model, the prompt and the rule for choosing a token are all the same. Non-Determinism of “Deterministic” LLM Settings, a preprint from twenty twenty-four, ran five language models on eight tasks, ten times each, at temperature zero. Accuracy varied by up to fifteen percent between those runs. One cause lies in the server. A shared service processes requests from many users in one batch, and the batch changes from moment to moment. The mix of requests in a batch affects the order in which the hardware adds numbers. Floating-point addition gives slightly different totals when that order changes. The model gives each possible token a score. When two tokens have almost the same score, that small difference decides which one is chosen, and every later token depends on that choice. With temperature zero, the model always picks the token with the highest score. The scores themselves can still change slightly from one run to the next. On a shared service, we should plan for some variation in the reply, and control the things we decide ourselves, such as the wording.

### Scene 9: What a reusable process keeps fixed

*Three parts stay the same while the cases change*

A process becomes reusable when three parts stay the same on every run and only the case changes. The first part is the instructions. With one agreed wording, we can compare results from one run to the next, and the wording changes only when someone decides to change it. The second is the context, meaning the standing rules and reference material that every case needs. Once the team shares it, the result stops depending on what one person remembers. The third is the definition of success. Replies will still vary, so each one has to meet the same written condition, whoever checks it. In the example about the telecom operations centre, the alarms are different for every fibre cut. The three steps keep their wording, the network map and the rule to ignore equipment under planned maintenance are always supplied, and every dispatch note must name one node and the alarms that point to it. An engineer on any shift can run that process, and a colleague can check the note. The model’s replies will still vary, and because our own changes no longer add to that, we can measure fairly how much variation comes from the model.

### Scene 10: What has to stay the same

*Instructions, context and a definition of success*

One passed test covers one case, which is enough for a question that will not return. Client work is usually a series of dependent steps, and an early error travels into every step that relies on it. When a rule stays in one person’s private chat, the rest of the team works without it. Setting the temperature to zero does not guarantee an identical reply either. What we can hold constant is the instructions, the context and the definition of success. As a first step, write down the prompt you retyped most often this month. A file is the first place to keep it, because a whole team can open the same file, and that is where the idea of Prompts as Files begins.

### Outro: Key principles

- One test covers one case: A passed test covers the wording and the case that was tested.
- Errors move forward: A wrong early answer enters every step that depends on it.
- Shared know-how: A rule left in a private chat cannot help the rest of the team.
- Three fixed parts: Instructions, context and the definition of success stay the same.

Known: One fibre cut. Unknown: Any repeated task.

A tested prompt covers one wording and one case. In a series of tasks, a wrong early answer moves forward, unless a check between steps stops it. Rules left in a private chat are lost to the team. Keep the instructions, the context and the definition of success the same on every run. We used one fibre cut in a telecom network as the example, and the same advice applies to any task a team repeats.

---
