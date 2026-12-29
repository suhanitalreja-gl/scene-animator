# Video script: Segment 1

Why a fluent answer can be invented, what a chat, a fixed workflow and an agent are, when an agent pays for itself, and one run of the loop traced and read in code.

Voice notes for TTS:
- Conversational pace, a host thinking aloud. Plain sentences, no rush.
- "Kalai" is read "kah lie", "ReAct" is read "ree act", "HotpotQA" is read "hot pot Q A", "SKU" is read "skew", "LLM" is read "L L M", "SDK" is read "S D K". "Anthropic" and "Willison" are plain English.
- Order numbers are read digit by digit ("order eight eight one two"). Percentages in words ("fifty-six percent"). Dates as "September twenty twenty-five".

Pronunciation map (applied to the spoken text only):
- Kalai -> kah lie
- ReAct -> ree act
- HotpotQA -> hot pot Q A
- SKU -> skew
- LLM -> L L M
- OpenAI -> Open A I
- SDK -> S D K

---

## Segment 1: The Agent Loop
*Source: `Segment1_video.html`*

### Intro (the speaker, on camera)

Hi everyone. A model with nothing to read can only guess, and the guess sounds as sure as a fact. That gets awkward when it lands in a customer email about a late order. An agent looks things up before it answers, and the idea is smaller than it sounds. We'll follow order eight eight one two, see what the model does and what our code does, and find where the run stops.

### Scene 1: The Agent Loop

*A confident answer about a rule nobody wrote*

A model can give a wrong answer that sounds every bit as sure as a correct one. It writes fluently whether or not it has anything to go on, so the wording alone tells us very little. That matters to anyone who plans to hand real work to a model. A chat assistant asked about a travel policy, for instance, may quote a clause that does not exist. So what changes if the model can go and look the rule up? It gets something real to answer from, and it also picks up new ways to cost us time and money. We'll see both by following a model through a loop of asking, reading and deciding.

### Scene 2: What this segment covers

*Five parts, in the order the questions arise*

That invented clause raises questions, and we'll take them in the order a careful buyer of this technology would ask them. First we define a chat, a fixed workflow, an agent and its memory, since everything else leans on those words. Then we ask why a fluent answer can be wrong, and when a model that looks things up is worth paying for. Next come three working terms: the tool call, the tool result and the messages list. With those we follow one run from first thought to stop, read it as code, and see how it can fail.

### Scene 3: Where the module is heading

*Six outcomes, and this segment opens the first two*

Those questions sit inside a longer path, and it helps to see where the module is going, because each step leans on the one before. We start with what an agent is and why a fluent answer can mislead, then we trace one run of its loop. After that we specify tools, and outputs that a script can check. Then we wrap the agent in limits on steps and cost, which we call a harness. Prompts that state a goal and a stopping point come next, along with model settings. We finish by testing on twenty saved cases, so that when something breaks we know which part to change.

### Scene 4: Chat, workflow, agent

*Three ways to use a model, and the memory an agent carries*

The first of those steps needs three names, since a model can be put to work in three quite different ways. In a chat, we send one prompt, get one reply and judge it ourselves. In a fixed workflow, our code decides every step in advance, and the model fills in one of them. An agent gets a goal and tools, meaning lookups or actions it can ask for, and chooses its own next move until it finishes. It also needs memory, the notes of what it has asked and learned so far. Now take order eight eight one two, which missed its delivery deadline. Paste in the order notes, ask for an apology email, and that's a chat. A script that sorts each delivery complaint into a queue is a fixed workflow. Asking why the order is late is work for an agent, since nobody knows the steps yet. Simon Willison, a software developer, puts it compactly: an LLM agent, built on a large language model, runs tools in a loop to achieve a goal.

### Scene 5: Why fluent answers go wrong

*Likeliest words, or an answer read from a system*

The made-up clause has a cause, and it starts with how a model writes. It learns to produce the likeliest next words, which for common facts are usually true. A fact that appeared only once in training leaves no pattern to learn, so the model fills the space with something plausible. Researchers at OpenAI and Georgia Tech set this out in September twenty twenty-five. Adam Kalai, one of the OpenAI researchers, gives the arithmetic with birthdays: if twenty percent appear once in training, expect at least twenty percent of birthday answers to be wrong. Testing adds a second push. When only accuracy counts, an honest "I don't know" scores the same zero as a wrong answer, so guessing pays. Will a sterner prompt fix it? Very probably not for a fact the model never had. Ask where order eight eight one two is, with nothing to read, and it can only guess a date. So we give it a system to ask, since an agent needs ground truth, a real result, at each step.

### Scene 6: When an agent is worth it

*Each rung adds cost and latency*

Looking things up helps with invented facts and adds a bill, so we need to know when it earns its keep. Anthropic says agentic systems trade latency and cost for better task performance, and warns that errors can compound. So the sensible order is to start with the simplest design. A single call is cheap and quick, though it cannot read anything live. A fixed workflow follows steps we wrote, so cost and delay stay predictable, but new cases mean upkeep. An agent copes with open work where the next step depends on what turns up. For order eight eight one two, one call can draft the apology and a workflow can route the complaint. Only the question of why it is late needs an agent. Is there a common mistake? Yes: wrapping a plain workflow in an agent loop adds delay and token spend with no gain in accuracy. So we move up a step only when the simpler design fails a test.

### Scene 7: Who does what in the loop

*The model asks, our code acts, the messages list remembers*

Once an agent earns its place, somebody has to do the looking up, and that somebody is ordinary code. The model never runs anything itself. It writes a request naming a tool and the details to use, which we call a tool call. Our code reads the request, runs the tool and sends back what it found as a tool result. Where does all this live? In the messages list, a plain list of the question, every request and every result, in order. The model keeps nothing between calls, so the whole list travels with each one. That list is the agent's memory. With order eight eight one two, the model asks for an order lookup, our code queries the order system, and the answer joins the list. Think of a remote analyst and a clerk with the keys to the filing room: one decides what to pull, the other fetches it. So the model chooses, our code acts, and every result goes into the messages.

### Scene 8: One run, traced

*Order 8812, three turns, one answer*

With those parts in place, we can watch them work through five steps, which are to reason, call a tool, read the result, decide and stop. Picture an operations manager asking why a warehouse missed the delivery deadline on order eight eight one two. First the model reasons that it needs the order itself, so it calls the order lookup. It reads back that the item, stock keeping unit or SKU forty-two, is on backorder. Is that the answer? Only half of it, because a backorder has a cause. So the model decides to go round again. Next it asks the supplier lookup about that item, and reads a forty-eight hour customs delay. Then it has both facts and needs nothing else, so it writes a short note on the root cause. It asks for no tool, and that is how the run stops. Two tool calls took three turns of the model, and each request followed from the result before it.

### Scene 9: The loop in code

*Fifteen lines carry the whole run*

The run we just traced fits in about fifteen lines of Python. A for loop sets a step limit, so a run that never settles still ends, here after ten turns. Inside it, one call sends the model the messages list and the list of tools, and the reply joins the messages straight away. Then comes the stop check: if the model asked for no tool, it has answered and we leave. Otherwise our code runs each tool it asked for. What if a tool fails? Say the supplier lookup cannot find that item: we send the error back as the result, so the model can read it and try another way. Last, the results go into the messages, and round we go. A software development kit, or SDK, can run this for us, with turn limits and tracing built in, meaning it saves each run. Still, Anthropic suggests starting with direct calls to the model, since frameworks can hide the text they send.

### Scene 10: How loops fail

*Grounding trades invented facts for repeated steps*

Code that runs can still go wrong, because a loop that looks things up trades one kind of failure for others. It can repeat a step, or read an empty result and carry on. Researchers at Princeton and Google Research measured this with ReAct, a method that mixes reasoning with searches, published at the ICLR conference in twenty twenty-three. They used HotpotQA, a set of questions needing several lookups, and compared it with reasoning alone. Made-up facts caused fifty-six percent of failures for reasoning alone, and none for ReAct. So did searching solve the problem? Only that part of it. Reasoning errors, including repeated steps, rose from sixteen percent of failures to forty-seven percent. Searches that returned nothing useful caused another twenty-three percent, a kind reasoning alone never had. Picture the supplier lookup for order eight eight one two coming back empty, and the model asking again and again. This is one benchmark, so treat it as a strong hint. A cap on turns is the cheap protection.

### Scene 11: What we established

*Five points, in the order we met them*

So where have we got to with order eight eight one two? A chat answers once, a fixed workflow follows our steps, and an agent chooses its own. A fluent answer is a guess until something checks it. The simplest design that passes a test is the one to use, since each step up costs time and money. Inside the loop, the model asks, our code acts, and the messages list carries the results forward. Looking things up cuts invented facts, and the turns still need a cap. One small habit helps: open a saved run and count its turns before trusting the answer. How well the model asks depends on what it is told about each tool, which is where the next segment begins.

### Outro: Key principles

- Chat, workflow, agent: An agent chooses its own next move inside the loop.
- Fluent is still a guess: A fluent answer stays a guess until something checks it.
- The model asks, code acts: Our code runs each tool, and the messages list carries the result.
- Cap the loop: A loop needs a turn limit, since it can repeat or read nothing useful.

Known: One late order. Unknown: Any agent we build.

An agent earns its place when the next step depends on a result. A fluent answer is still a guess until something checks it. The model asks for a tool, our code runs it, and the messages list carries every result back. Every loop also gets a cap on its turns. We learned this on one late order, and it holds for any agent we build. Before trusting an answer, we can open the run and count the turns.

---
