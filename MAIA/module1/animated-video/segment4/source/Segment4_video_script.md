# Video script: Segment 4

How to specify a tool for function calling, limit its access, handle its errors, and constrain an agent's output so a downstream system can validate it.

Voice notes for TTS:
- Conversational pace, an expert teaching working professionals. Short sentences, no rush.
- "JSON" is said Jason. "get_claim" is said get claim. "claim_id" is said claim I D. "policy_rule" is said policy rule, and "hand_back" is said hand back.
- "enum" is said ee-num. "API" is said as letters, A P I. "idempotent" has its stress on the second syllable, eye-DEM-potent.
- Claim numbers are said digit by digit, "two oh four" and "nine nine nine". Money is spoken in full, "three hundred and eighty dollars".

Pronunciation map (applied to the spoken text only):
- JSON -> Jason
- get_claim -> get claim
- claim_id -> claim I D
- policy_rule -> policy rule
- hand_back -> hand back

---

## Segment 4: Tools and Checkable Output
*Source: `Segment4_video.html`*

### Intro (the speaker, on camera)

Hi everyone. An agent can do well in a demo and still fail at integration, because the system receiving its output needs the right fields and the right data types. When those break, someone ends up checking and re-keying records by hand, and the cost saving shrinks. Most of the fix is interface design. We'll take one agent that reviews expense claims, specify its tool, give its output a schema, and decide in advance what happens when either one fails.

### Scene 1: Tools and Checkable Output

*Two interfaces connect an agent to the business*

Think about an agent pilot that looked good in the demo, then stalled when its output had to feed a finance system. In the demo, a person read every answer and filled in the gaps. The finance system reads fields, and it rejects a date that turns up where an amount should be. That’s an integration problem, and it runs in both directions. An agent reaches other systems through function calling, also known as tool calling: the model emits a structured request, and application code executes it. Then it passes its result to a downstream system, the next software in the process. Both are interfaces, and an interface needs a contract: which fields, which data types, and what happens on failure. Without one, people check and re-key the output by hand, and that labour eats into the saving. So how do we specify both contracts so that a model can use them and software can check them?

### Scene 2: What we’ll work through

*The tool interface first, then the output interface*

Those two contracts break down into five pieces of work, and we’ll take them in the order a run meets them. First, we define tool definition, input schema and tool result, the three parts of any function call. Then we specify a tool by what it can read, what it can do and what it remembers, because that sets its risk. Next, we handle a tool call that fails, since the error message decides whether the run recovers. After that, we build structured output, so a downstream system can validate every field. And last, we handle malformed output, which breaks its schema, and we test what a schema can’t.

### Scene 3: The parts of a function call

*The model requests, and the runtime executes*

Function calling connects a model to systems it can’t reach by itself, such as a database or an API, the interface an application exposes to other software. Three terms describe that contract. The tool definition is the specification we send the model: the tool’s name, a description, and the inputs it accepts. The model never sees the implementation, so it selects a tool from the definition. The input schema is the part that lists each input field, its data type, and whether it’s required. The usual format is JSON Schema, a standard for describing structured data. The tool result is whatever comes back after execution, and it joins the context for the model’s next decision. So what executes the call? For the tools we build, it’s the runtime, the application code around the model. That separation matters commercially, because permissions, logging and spending limits then sit in code we control. So when a vendor says its agent integrates with your systems, ask for the tool definitions. They show what the model can request.

### Scene 4: A tool definition, part by part

*The model selects a tool from this specification*

A tool definition works like a prompt, because the model reads it on every call and picks its next action from it. We write it in JSON, a text format that pairs field names with values. The name identifies the tool. The description states what the tool does, when to call it, and its limits. Anthropic calls this the biggest single influence on how well a tool gets used, and advises at least three or four sentences. The input schema gives each field a data type, and the required list names the fields a call can’t omit. Picture a finance team whose agent reviews expense claims. Its look-up tool is get_claim, with one required field, claim_id, typed as a string, which means text. The description says to call it before deciding, and warns that it can’t search by employee name. Would a larger tool set make the agent more capable? Only up to a point, because every definition adds input tokens to each call, and gives the model another chance to select the wrong tool. So a long list of integrations carries a cost in tokens and in reliability.

### Scene 5: What a tool can read, do and remember

*Access decides what a wrong call can cost*

A good definition helps the model make the right call, and access decides what a wrong call can cost. So we specify three things. The first is read access, the data a tool can return. All of it enters the context, so we apply least privilege: grant only the access the job needs. The second is write access, what a tool can change. Each change to another system is a side effect, and a payment is hard to reverse. A retry can repeat it, unless the tool is idempotent, meaning a duplicate call has no further effect. The third is memory. A tool definition has no field for it, so the runtime stores any state and returns it when the model asks. For our finance team, get_claim reads one claim at a time. It has no write access, so it can’t pay anyone, and a repeated call does no harm. Is it enough to state those limits in the description? The model needs them there, but the runtime has to enforce them. So access design sets an agent’s operational risk, and read-only is the lowest-risk way to start a pilot.

### Scene 6: When a tool call fails

*The error message decides whether the run recovers*

Even a read-only tool will fail in production, through a timeout, a dropped connection, or a request for missing data. Error handling decides whether the run recovers, because the model knows only what the tool result tells it. An opaque error reports a failure and gives no cause. The model can’t tell a temporary fault from a bad input, so it may repeat the call and burn tokens, or cover the gap with a guess. An actionable error says what went wrong and what to try next. We also mark it as an error, so the model doesn’t read it as data. Say the agent requests claim nine nine nine, which isn’t in the claims file. An opaque error stalls the run. An actionable one says no such claim exists, so check the number or ask the submitter. The agent can correct the input, or hand the case back. What if the failure never clears? The runtime needs its own limits, and OpenAI recommends a cap on calls and a timeout for each one. So error handling affects both reliability and token cost. When you assess an agent, ask to see a tool fail.

### Scene 7: Structured output

*A record that a downstream system can validate*

Once its tool calls succeed, the agent reaches a decision, and a downstream system has to act on it. By default, a model returns prose. The same decision can come back in different wording each time, so any code that parses it will be brittle. Structured output fixes that interface: the model returns a record with set fields, defined by a JSON Schema, as the tool’s input was. What does that give us? Validation, an automated check on every field. Code can confirm that required fields are present, that an amount is a number, and that a decision comes from an enum, a closed list of allowed values. Anthropic and OpenAI both accept a schema with the request, and hold the reply to it. Take claim two oh four, a hotel bill for two nights. The claim_id identifies it. The amount is three hundred and eighty dollars. The decision is approve, from an enum of approve, refuse and hand_back. The policy_rule cites the limit, hotels up to two hundred dollars a night. So the finance system can process that record with no re-keying, and an auditor can see which rule the agent applied.

### Scene 8: Handling malformed output

*Discard, retry once, then fall back to a person*

Schema enforcement fails rarely, but at production volume a rare failure still turns up. We call it malformed output: a reply that breaks its schema, because a field is missing, a data type is wrong, or the reply hit its token limit partway through. Could the code repair the record itself? It could, but that writes a guess into the system of record, the database the business treats as authoritative. So we set a retry policy, which fixes the number of attempts and what follows. First, we discard the whole record, because we can’t trust the fields that did arrive. Next, we retry once, since a one-off failure may not recur. Then we use a fallback, and hand the case to a person after the second failure. Two in a row suggest that the prompt and the schema conflict, and a third call won’t fix that. Schema design also reduces hallucinated values. If a value may be missing, let the field accept an empty one. Claim nine nine nine has no amount, and a schema that insists on a number pushes the model to invent one. So malformed output becomes a cost we can plan for: one extra call, and occasionally a reviewer’s time.

### Scene 9: Valid structure, wrong value

*A schema checks structure, and accuracy needs ground truth*

Once a record passes validation, it’s tempting to treat that pass as evidence of accuracy. What did the schema test, though? Structure alone: the required fields are present, and each data type is correct. It never queried the claims file, so it can’t know whether the values are true. OpenAI’s own guide to the feature says so in one line: “Structured Outputs can still contain mistakes.” Go back to claim two oh four. The agent could return three hundred and eighty dollars, or it could return three thousand eight hundred. Both are numbers, both sit in the right field, and both pass. Only the claims file tells them apart, because it holds the ground truth, the known correct value. So validation needs a second stage, a semantic check, which tests whether a value is right. Here, it looks up the claim in the system of record and compares the two amounts. That’s ordinary code, so it adds no inference cost. When a vendor quotes a schema compliance rate, that figure measures format. Ask how often the values are correct, and which ground truth the vendor used.

### Scene 10: Two interfaces, two contracts

*What the model can call, and what it hands on*

So a tool and its output are both interfaces, and each one needs a contract. The tool definition tells the model what to call and when. Least privilege limits the damage from a wrong call, and the runtime holds any memory. When a call fails, an actionable error lets the run recover. On the output side, a schema makes every field testable, and a retry policy covers the replies that break it: discard, retry once, then hand back to a person. And because a valid record can still be wrong, add one semantic check first: pick the field that carries the most financial risk, and compare it with your system of record. With both contracts in place, what’s left to specify is the work itself, and whether we’re delegating a task or a goal.

### Outro: Key principles

- Specify the tool: The definition says what the tool does and when to call it.
- Return actionable errors: An actionable error says what failed and what to try next.
- Define a schema: A schema lets code validate every field of the output.
- Check against ground truth: A semantic check compares values with the system of record.

Known: Expense claims. Unknown: Agents in production.

An agent connects to a business through its tools and its output. The tool definition tells the model what to call and when. If a call fails, an actionable error lets the run recover. A schema makes every field of the output testable, and a semantic check compares the values with ground truth. We applied that to a finance team's expense claims, and the same contracts apply to any agent in production. A bad record stops at our checks, before it reaches the ledger.

---
