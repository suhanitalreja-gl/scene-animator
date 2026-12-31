# Foundations and Prompting for Agents

*Scope:* This brief examines how large language models (LLMs) and agents work, what to consider when building them, and how to prompt and evaluate them. We cover LLM behavior (context size, effort, randomness, cost), agent fundamentals (loop with tools and memory vs simple chat or fixed scripts), the coding loop of an agent (plan → tool call → interpret → decide → stop), defining and using tools with structured outputs, distinguishing one-off tasks from long-running goals (TCR vs GCS prompts), prompt engineering for agents, simple agent harnesses (step/time/cost limits, checks), and basic agent evaluation (success criteria, test cases, catching failures).  Each section explains the idea, how it works step-by-step, cites evidence from docs and research, shows example code (where technical), includes business and engineering examples, decision trade-offs (accuracy/cost/speed/risk), common pitfalls, and a quotable from a named source.  

## 1. LLM behavior and model choice

**What it is:** LLMs have a **context window** (“working memory”) limited by tokens they can process at once.  They generate outputs probabilistically: you can adjust **non-determinism** (randomness) with *temperature* or sampling settings.  Models charge per token (input+output) so **token cost** matters: larger context or longer answers cost more.  You can also trade **“reasoning effort”** (how many tokens or thinking steps the model uses) for thoroughness: e.g. Anthropic’s `effort` parameter spends more tokens for more thorough answers.  Practically, choose a model tier by balancing **accuracy vs cost and latency**: larger models usually perform better on complex tasks but are slower and more expensive.  For simple tasks or high volume, a smaller or “mini/nano” model often suffices with dramatically lower cost.  Reducing temperature or using a higher `effort` level generally improves answer consistency (less randomness) at the expense of cost and time. 

**How it works:** When you send text to an LLM, it splits text into tokens. The **context window** holds all recent conversation and prompt tokens; if you exceed it, the oldest tokens are dropped (or the request is rejected).  Larger windows allow more context (e.g. GPT-4.1 and Claude Fable support up to ~1,000,000 tokens).  However, very large contexts can dilute model focus (“context rot”): Anthropic notes that *“as token count grows, accuracy and recall degrade”*.  During generation, at each step the model predicts next-token probabilities. A higher **temperature** makes low-probability tokens relatively more likely (more randomness). A temperature of 0 forces the single most probable token each step (deterministic).  The *effort* setting (Anthropic) controls how many tokens the model “spends” thinking per answer: higher effort yields deeper reasoning (more tokens, slower and costlier).  Token usage is billed per million: e.g. OpenAI’s GPT-4.1 mini costs ~$0.40 per million input tokens and $1.60 per million output tokens, while GPT-4.1 nano is faster/cheaper (supporting the same 1M-context but lower latencies).

**Evidence:** Vendors document these properties.  OpenAI’s GPT-4.1 docs state its mini model has a 1,047,576-token context window and costs $0.40 input / $1.60 output per million tokens.  The GPT-4.1 announcement highlights mini is 83% cheaper than GPT-4o with only a small loss in accuracy and about half the latency, and GPT-4.1 nano is even faster/cheaper.  Anthropic docs explain that *“as token count grows, accuracy and recall degrade”*, and allow controlling effort so “higher effort levels spend more tokens for more capability; lower levels… give up some capability for faster, cheaper responses”.  IBM explains temperature: *“A lower temperature value helps the LLM produce more coherent and consistent text… [a] high temperature… seems more creative but [is actually] less determined by the training data”*.  Industry blogs like LangChain’s note that benchmarks (accuracy) differ from agent performance: choose a model on baseline metrics, but an agent’s actual accuracy depends on your full setup.

**Code (Python example):** Choosing a model and settings in OpenAI’s API:
```python
from openai import OpenAI
client = OpenAI()
response = client.chat.completions.create(
    model="gpt-4.1-mini",
    temperature=0.2,           # lower randomness
    max_tokens=5000,          # output length limit
    messages=[{"role": "user", "content": "Summarize our Q3 results."}],
)
print(response.choices[0].message["content"])
```
Here `model` picks size/tiers, `temperature` controls randomness, `max_tokens` limits length (more tokens = more cost). Smaller models (e.g. `"gpt-4.1-nano"`) cost less but may be slightly less accurate on complex tasks.

**Examples:** 
- *Sales report generation (business):* For a brief product feature summary, a smaller model (e.g. GPT-4.1 nano) with moderate temperature might be enough, keeping token cost and latency low. For a detailed market analysis, a larger model at high effort may be justified for accuracy, despite higher cost.  
- *Data analysis (technical):* When asking an LLM to analyze a dataset snippet, a larger model or higher effort may find subtle patterns (higher accuracy), but a small model at low cost/fast speed can handle simpler tasks like calculating totals from tables.

**Decision (Model Tier):** A technical lead chooses based on *accuracy vs cost vs latency*. Larger models (GPT-6 series, Claude Opus 5.x) excel on complex reasoning but cost much more ($8–$40 per million tokens). Smaller models (GPT-5 mini, GPT-4o mini) are faster/cheaper but slightly less accurate. If cost and speed are critical (e.g. high-volume support queries), use smaller models; if accuracy/detail is critical (e.g. legal summary), use a higher-tier model. One can also adjust effort/temperature: higher effort or lower temperature yields more consistent answers (at higher cost/latency). The trade-off is always: *better reasoning* costs *more tokens/time*. 

**Pitfalls:** Overloading the context window can hurt output quality (“garbage in, garbage out”). Using too high temperature can produce irrelevant or hallucinated content. A common misread: bigger context always means better – in fact, Anthropic warns that *more context isn’t automatically better* due to “context rot”. One expert quip: *“As token count grows, accuracy and recall degrade”*.

## 2. What is an Agent

**What it is:** An *agent* is an LLM plus a *harness* that gives it **actions** beyond just replying.  In plain terms, it’s “chat with tools and memory.”  Unlike a normal chatbot (just one-off conversation) or a fixed script (hardcoded steps), an agent can **plan, call tools, and remember state autonomously**.  In other words, it’s *“a model in a loop with tools and memory,”* not just a single prompt or fixed workflow.  IBM describes agentic AI: “AI agents don’t just think; they do. By themselves, LLMs simply generate text based on context, but they can be integrated with memory, APIs, decision logic… to perform specific tasks, like booking a flight or piloting a self-driving vehicle.”.  The LLM serves as “the brain,” while the harness provides tool interfaces (APIs, databases, computation) and stores intermediate results (memory).

**How it works:** A basic **agent loop** is:  
1. The agent reads the current context and its memory.  
2. The LLM *reasons* (often via chain-of-thought) and decides on an *action*: either produce a final answer, call a tool, or ask for more information.  
3. If it calls a tool, it emits a structured tool-call with the chosen function name and arguments.  
4. The harness executes that tool (e.g. query a database, run code, web search) and returns the result.  
5. The agent reads the tool output, updates its memory/context, and goes to step 1 again.  

This loop repeats until the agent signals it’s done (success), gives up (fail), or passes control back to a person. IBM notes that agentic systems integrate *memory, APIs, decision logic and other external systems*.  In contrast, a plain chatbot can only generate text (no tools), and a fixed workflow just runs predetermined steps (no AI decisions). An agent dynamically chooses what to do next.

**Evidence:** The Wikipedia entry for LLMs notes that a “software harness can provide LLMs with memory and access to tools such as web search”, capturing the agent idea. Vendor docs illustrate typical agent loops. For example, OpenAI’s tool-calling guide outlines a five-step cycle: present prompt+tools, get a tool call, execute it, feed the result back, and finally get a concluding answer. The example code in OpenAI’s docs shows this: after the LLM requests `get_horoscope(sign="Aquarius")`, the code runs that function and then prompts the model again with the output to finish the answer.  Anthropic similarly describes agents that use tools in a loop (their SDK has a “Create an agent” API). 

**Code (Python example):** A minimal pseudocode for an agent loop using OpenAI’s function-calling style:
```python
input_list = [{"role": "user", "content": "Find Python version on this server."}]
tools = [{"type": "function", "name": "run_shell", 
          "description": "Runs a shell command and returns output.",
          "parameters": {"type": "object", "properties":{"command": {"type":"string"}}, "required":["command"]}}]
# 1. Prompt model with tools available
response = client.responses.create(model="gpt-6.3-astra", tools=tools, input=input_list)
input_list += response.output  # add model's answer or tool calls to dialogue
for item in response.output:
    if item.type == "function_call":
        # 2. LLM decided to call a tool; execute it
        args = json.loads(item.arguments)
        result = run_shell_command(args["command"])  # external tool call
        # 3. Feed the tool output back as a function_call_output
        input_list.append({"type":"function_call_output", "call_id": item.call_id, "output": result})
# 4. Ask model to finish using the tool output
final_resp = client.responses.create(model="gpt-6.3-astra", tools=tools, input=input_list)
print(final_resp.output_text)  # final answer
```
This code: *defines tools* (with JSON schemas), prompts the LLM, *executes* any tool calls it makes, and then *prompts again* for the final answer.

**Examples:**  
- *Support ticket (operations):* A support agent might be given a customer’s problem description (goal) and could use an LLM to decide to call a knowledge-base search API tool, then summarize the answer. A simple chat prompt wouldn’t fetch the data; an agent loop can.  
- *Data task (engineering):* Suppose a developer asks for a statistical summary of a dataset. An agent could call a Python tool (`pandas.describe()`) to process the data file and then let the LLM interpret the results.

**Decision (When to use an agent):** The technical lead must decide: is a single prompt (LLM alone) enough, or do we need the complexity of an agent/harness?  If the task is *one-shot* and self-contained (e.g. writing an email, analyzing a single paragraph), a plain prompt (maybe with a few in-context examples) suffices. If the task requires external data, iterative problem-solving, or long-term memory (e.g. daily report generation from multiple sources), an agent with tools/memory is needed. Agents are more complex to build and debug but can automate workflows (higher automation, risk of bugs); prompts are simpler but more manual. Cost/speed: agents may require multiple LLM calls and tool calls per task (higher cost and latency) vs one-shot prompts.

**Pitfalls:** It’s easy to misclassify: treating a complex goal as a simple prompt leads to brittle “chains of prompts,” while over-engineering simple tasks into full agents wastes resources. As one practitioner notes, *“The difference between casual AI use and real leverage isn’t clever prompts. It is structure.”* – i.e. agents require clear design. Quoting IBM on agents: *“LLMs by themselves simply generate text… [but] integrated with memory, APIs, decision logic… to perform tasks”*. Without proper checks, an agent might call the wrong tool or enter loops; ensure you define clear stopping conditions and error handling.  

## 3. The Agent Loop in Code

**What it is:** This is the *mechanical flow* of an agent. It consists of: (1) **Reasoning** (model generates next action), (2) **Tool call** (model asks to use a tool), (3) **Tool execution** (code performs the action), (4) **Reading result** (model ingests the output), (5) **Next step or stop**. The run ends when the agent either **completes the task**, **gives up** (cannot proceed), or **hands off to a person** (if a manual review is needed). 

**How it works:** In code, you typically loop until a stopping condition. Each iteration sends the current context (including any previous tool outputs) to the LLM. The LLM’s response is parsed: if it’s a function/tool call, you extract the name and arguments and execute the corresponding code; if it’s a final answer or an error, you break. After the tool result, you append it to the dialogue and loop again.  Pseudocode loop:
```
while True:
  response = call_model_with_context(context)
  if response.type == "finish":
      # Agent decided to stop with an answer or failure
      break
  if response.type == "tool_call":
      # 1. Parse the requested tool and args
      tool_name, params = parse_function_call(response)
      # 2. Call the tool (external function)
      tool_output = tools[tool_name](**params)
      # 3. Add tool output to context
      context.append({"type": "tool_result", "name": tool_name, "output": tool_output})
      continue
  # (Optionally) handle retry or give-up criteria
```
This matches OpenAI’s described flow: make a request with tools, receive tool call, execute it, feed back output, then receive final response. The code snippet in [83] illustrates steps 1–4 in Python.

```python
client = OpenAI()
tools = [{"type": "function", "name": "run_shell", 
          "description": "Runs a shell command", 
          "parameters": {"type": "object", "properties": {"command": {"type": "string"}}, "required": ["command"]}}]
# Initial user query
dialog = [{"role": "user", "content": "What files are in /data?"}]
# 1. Ask model (it might call 'run_shell')
resp = client.responses.create(model="gpt-6.3-astra", tools=tools, input=dialog)
dialog += resp.output
for item in resp.output:
    if item.type == "function_call" and item.name == "run_shell":
        args = json.loads(item.arguments)
        result = subprocess.run(args["command"], shell=True, capture_output=True).stdout.decode()
        # 2. Provide tool output back to model
        dialog.append({"type": "function_call_output", "call_id": item.call_id, "output": result})
# 3. Ask model to finish using the output
final = client.responses.create(model="gpt-6.3-astra", tools=tools, input=dialog)
print(final.output_text)
```
This code (based on [83]) shows a loop where the model may call `run_shell`, we execute it, and then prompt the model again. 

**Examples:**  
- *HR Compliance Check:* An HR staffer wants to verify a policy document covers all requirements. An agent could use a tool to retrieve and parse the document, then iteratively query the LLM for missing clauses, looping until all checks pass.  
- *Data Science:* An engineer asks for a data plot. The agent can call a Python plotting tool; the LLM describes the needed code, the tool returns an image or CSV, then the LLM interprets it.

**Decision (Limits and stopping):** A lead must define limits: e.g. “max 5 tool calls” or a time budget.  OpenAI recommends *“setting a deadline and maximum number of function calls,”* and stopping when limits are reached or the model refuses. You might implement a loop counter to “give up” if too many iterations. Providing a clear stop sequence or explicit “finish” action in the prompt helps. Over-limit runs risk infinite loops or runaway costs; too-strict limits might cut off valid solutions.

**Pitfalls:** Common issues include *malformed tool outputs* or JSON. If the LLM returns invalid JSON for a structured response, parsing fails. Always validate tool output before feeding back. Handle exceptions (e.g. network errors) gracefully and feed an error message to the agent. Misreading a tool call can loop indefinitely; include a fallback (e.g. after 3 tries, break). As one source warns, *“stop if you reach [limits] or the model refuses the request”*. Test each branch carefully, since agents can fail silently by not following prompts exactly. 

## 4. Tools and Structured Outputs

**What it is:** *Tools* are defined external functions or APIs the agent can call (e.g. search, code execution, database queries). Each tool must specify what it **reads (inputs)**, **does**, and **returns (outputs)**, ideally in a structured form. Structured outputs (like JSON) allow the harness to parse the result automatically. For example, a “search” tool might take a `query` string and return a `results` list in JSON. We define *input schemas* (JSON types) and expect *output schemas*.  We must handle tool failures (timeouts, errors) and malformed output (e.g. invalid JSON).

**How it works:** In practice, we register tools with the model using a schema. For example, OpenAI’s function-calling schema uses JSON specifications: each function has a name, description, and `parameters` with JSON schema of required inputs. When the LLM calls a tool, it emits a JSON-formatted “function_call” with arguments. We then run the tool code, capture its output (text or JSON), and feed it back to the model either as structured JSON or text.  The next LLM prompt can **check** the tool output: e.g. if output schema says fields “temperature” and “unit”, the agent can verify they exist. If output is malformed (e.g. missing fields or wrong type), the harness should catch this and either re-call the tool or signal an error back to the model.  OpenAI’s docs advise always validating calls: *“Count each call before you run it… set a timeout for each call… Stop if… the response is incomplete.”*. 

**Evidence:** The OpenAI function-calling guide shows a complete example: they define a tool `get_horoscope` with a JSON schema for its input (requiring a `"sign"` field). The model returns a tool call with valid JSON arguments, the code executes it, and then returns a structured output (the horoscope string) to the model.  OpenAI notes that tool outputs can be *“structured JSON or plain text”*.  Built-in tools (e.g. ChatGPT’s web search) also have fixed schemas. Vendor docs stress including schemas so the agent can parse tool results reliably. 

**Code (Python example):** Defining and using a structured tool with OpenAI:
```python
tools = [
    {
        "type": "function",
        "name": "lookup_user",
        "description": "Get user info by ID",
        "parameters": {
            "type": "object",
            "properties": {
                "user_id": {"type": "integer", "description": "User ID number"}
            },
            "required": ["user_id"],
        },
    }
]
def lookup_user(user_id):
    # Example tool implementation
    return {"name": "Alice", "email": "alice@example.com"}  # JSON output
# Prompt model with tools
dialog = [{"role": "user", "content": "Find email for user 123."}]
resp = client.responses.create(model="gpt-6.3-astra", tools=tools, input=dialog)
for item in resp.output:
    if item.type == "function_call" and item.name == "lookup_user":
        args = json.loads(item.arguments)
        result = lookup_user(**args)
        # Return structured output
        dialog.append({"type":"function_call_output", "call_id": item.call_id, "output": json.dumps(result)})
```
Each tool call output here is JSON, allowing the agent to easily extract fields later. This follows the pattern in [83] and [80].

**Examples:**  
- *Sales analytics (finance):* A tool might query sales database: `get_sales_data(date_range) → {total_sales, best_sellers}`. The agent can then use the returned JSON fields in its analysis.  
- *IT operations (engineering):* A `run_diagnostics(host)` tool returns `{cpu_usage, mem_usage, status}`. The agent checks these values to decide if intervention is needed.

**Decision (Tool use):** Determine what tools to expose. Built-in tools (search, code execution) come from the platform (e.g. ChatGPT plugins) vs *custom tools* your code provides. Each tool adds capabilities (and security/risk). More tools means more power (accuracy, flexibility) but also more complexity and potential for error (bad tool calls). Ensure each tool’s input/output schema is well-defined and strict. For example, OpenAI allows `"strict": true` to enforce schema validation. Consider time/cost: calling external APIs or running code can be slow/costly. Set timeouts and catch errors.  

**Pitfalls:** Common failures: misformatted output (e.g. model returns text instead of JSON) – then parsing fails. Guard against this by specifying clear schemas and using `strict`. Also, tools can fail (e.g. 404, exception). Handle such errors gracefully (e.g. return an `error` field in JSON). OpenAI advises setting *"max_tool_calls"* and *timeouts*, and *stopping if* “model refuses or incomplete”. One expert quip: *“Set a timeout for each call… Stop if… the response is incomplete. Tell the caller why you stopped.”*. If the agent misreads a tool output, it may loop incorrectly or hallucinate. 

## 5. Task vs Goal

**What it is:** A *task* is a one-off job with a clear end (e.g. “Translate this paragraph”), whereas a *goal* is a broader, ongoing mission (e.g. “Improve department efficiency”).  Task-oriented work is done with a single prompt: we specify *TCR* (Task-Context-Result) – the instruction, the context, and the desired result.  Goal-oriented work delegates multi-step actions to an agent: we use *GCS* (Goal-Context-Success) – stating the goal to achieve, relevant context, and success criteria.  For example, a task prompt might be: *“Task: Draft a summary email. Context: [email thread]. Result: a concise summary.”*  A goal prompt might be: *“Goal: Increase website traffic. Context: [company data]. Success: 20% increase in signups, within 3 months.”*.

**How it works:** For a simple task, the LLM just generates an output and stops. For a goal, we typically build an agent or a long-running process: the model plans steps toward that goal. The prompt template changes: the seed material’s pattern is to label goals explicitly so the agent knows it is supposed to act autonomously. Tasks use TCR: a single “you are given a task…” instruction. Goals use GCS: the prompt includes a high-level goal, context information, and “Success means…” criteria. This framing is taken from our course’s G/T/C/S (Goal/Task, Context, Success/Result) template. By naming it in the prompt (Goal or Task), we let the model or system apply the correct mode.

**Evidence:** While we did not find third-party sources specifically calling out TCR vs GCS, practitioners emphasize the distinction between single prompts and agentic workflows. A case study notes: “Most professionals… still treat AI as a one-off prompt tool… [but] if [you] wanted AI to act as true augmented intelligence… [you] had to stop prompting and start designing a system.”. The blogger contrasts *“one-off prompts”* (isolated tasks) vs *“multi-agent workflows”* (ongoing goals). The idea of specifying goals and success criteria in prompts is common in agent design (e.g. giving the agent high-level objectives and stopping conditions). Our GCS pattern formalizes that.

**Examples:**  
- *Onboarding a process (HR):* Task: “Extract key dates from this email.” (TCR).  Goal: “Automate our new employee onboarding process: Context includes company policies; Success means all steps (documentation, training) complete by the end of week 1 without manager intervention.” (GCS). The first is solved with one prompt. The second would involve an agent coordinating multiple tools/tasks.  
- *Data project (engineering):* Task: “Generate a SQL query to count orders per region.” (TCR prompt). Goal: “Set up a daily sales-report pipeline: fetch data, aggregate, email report. Success means an email is sent each morning with correct data.” (GCS prompt, likely with an agent/harness).

**Decision:** Identify if your work is *one-off or delegation*. If it’s single-step with immediate output, use a TCR task prompt. If it’s a project or ongoing objective, use GCS and possibly an agent. Simple rule: does the LLM just answer and stop, or does it need to plan and act? For task-like queries, a direct prompt is cheaper/faster. For goal-like projects, set up an agent with a GCS prompt and a harness.

**Pitfalls:** Mislabeling work can cause failure. If you treat a complex goal as a single prompt, you’ll only get a partial answer. Conversely, over-engineering a simple task wastes resources. As one writer noted: *“A great one-off prompt is easy… A shared workflow is harder because different users phrase requests differently.”*. In short, don’t ask an agent to run your entire workflow if a simple prompt suffices, and vice versa.

## 6. Prompt Engineering for Agents

**What it is:** Crafting prompts for agents involves specifying *the goal, context, success criteria,* and *constraints*, and giving the model instructions or examples to follow (system prompts, etc). Our pattern is GCS: explicitly label the Goal and Success criteria in the prompt. You typically have a **system message** (e.g. “You are a helpful AI agent that…”), **instructions/examples** (few-shot if needed), and **user messages** defining goal and context. You also define *stopping conditions* (when the agent should stop or hand off). Keep prompts versioned like code, noting changes.

**How it works:** Write a clear system message that sets the agent’s role and tone (e.g. “You are an assistant who can use tools.”). In user content, structure as:
```
Goal: [what needs to be achieved]
Context: [relevant details, resources, constraints]
Success: [how to know it's done]
```
Optionally provide examples of good and bad outputs (few-shot). Include any **constraints** (time, budget, style). The agent should produce actions until the Success conditions are met or a stop trigger occurs. You control stops via instructions like “Stop when done” or through tool logic (e.g. an "end" tool). Keeping prompts under version control is best practice so you can track why you changed wording. 

**Evidence:** Vendor docs suggest system vs user messages: OpenAI’s Chat API has a special `role: "system"` message for instructions.  While we lack a direct citation for GCS, many prompt-engineering guides stress clear structure. For stop conditions, OpenAI’s docs mention *“Stop sequences”* for completions: e.g. setting a sequence like “### End” to signal the model to stop. The function-calling guide also advises enforcing limits and terminating: *“Stop if you reach either limit… or the response is incomplete. Tell the caller why you stopped.”*. The requirement to version prompts follows software practice; unfortunately we have no direct source, but it’s analogous to tracking code changes.

**Code (Markdown-like pseudo-prompt):** (This is the GCS pattern; not code to run, just showing format.)
```
System: You are an AI project manager agent that uses tools to achieve goals.

User: Goal: Compile a weekly sales performance report.
Context: We have daily sales data in CSV format on the company drive. Reporting criteria: total sales, top 3 products, compare to last week. 
Success: The report (PDF) is emailed to stakeholders by Monday 9am.

Stop when: report sent and contains required data. If stuck, escalate.
```
Each line (Goal, Context, Success) is a component our course template uses. We would keep this prompt in a text file and commit it (e.g. git) so edits are tracked.

**Examples:**  
- *Marketing campaign (sales):* Your GCS prompt might say: Goal: “Create and send a campaign email.” Context: past successful templates, brand guidelines. Success: email sent and confirmed opened by 10% of recipients.  
- *Data pipeline (engineering):* Goal: “Refresh the daily dashboard.” Context: MySQL database credentials, report template. Success: Dashboard updated and accessible each day.  

**Decision:** How much prompt engineering vs system build? For goals, invest effort in specifying success criteria and stop triggers so the agent knows when to finish. Simpler tasks might just need a single instruction. Note that more complex prompts (with few-shot examples) can improve performance at the cost of longer context.  

**Pitfalls:** Overcomplicating prompts can confuse models. Use system messages for global rules (e.g. “You can use the ‘web_search’ tool…”) and user/instruction messages for tasks. A common misstep: forgetting to tell the model when to stop or hand off. Always include explicit success criteria or stopping signals (like “Stop after sending the report”). As IBM notes, control parameters like *Stop sequences* can help enforce length. Also, do not hide important details only in the system message: keep the goal and success clearly in user content.

## 7. Simple Harness and When It’s Needed

**What it is:** A *harness* is the code around the LLM that enforces limits, invokes tools, and checks outputs. A *simple harness* might just wrap a prompt and parse JSON; a more complex harness tracks steps, time, and cost. Use a harness when a prompt alone can’t handle the complexity (e.g. when using tools or memory). Key harness features: **step limits** (max loop iterations), **time limits**, **token/cost limits**, and **validation checks** on each input/output.

**How it works:** The harness runs the agent loop code above. It should keep counters of steps and tokens. For example, count each tool call and stop if >N. Measure elapsed time and abort if over budget. If using OpenAI, their response includes `usage.tokens`; sum these and ensure cost is within limits. For inputs/outputs checks: after every model or tool output, validate against expected schema. E.g. if the LLM should output JSON, parse it and catch errors. If a tool output comes, ensure it has required fields. If a check fails, either retry or modify the prompt context to correct it.

**Evidence:** OpenAI’s guide explicitly suggests safeguards: *“Set a deadline and a maximum number of function calls for the whole task… Stop if you reach either limit, the model refuses, or the response is incomplete.”*. LangChain (a popular agent framework) likewise builds in max iterations to avoid infinite loops. Amazon’s builder blog notes that for multi-agent workflows you need *“fixed schedules, input tracking, and independent review”* – implying structured harness logic.  

**Examples:**  
- *When to skip a harness (prompt only):* Writing a single email or summarizing text usually just needs a direct prompt. No harness needed.  
- *Using a harness (agent):* Automating a weekly report requires tools (data access) and likely multiple steps. We’d code a loop that calls LLM, runs queries, etc., with checks.  
- For limits: If each tool call costs tokens, we might set `max_tool_calls=5` and a 60-second total time. If either is exceeded, the agent stops with an error.  

**Decision (tool vs prompt):** If your task requires external tools (databases, search, calculators), you need at least a minimal harness to manage those calls. If not, a single prompt might suffice. Any time you use function-calling or plugins, you automatically have a harness in your client code. Choose to invest in harnessing when the task is goal-oriented or uses multiple steps. If the business goal can be met by one or two queries, skip the harness – it only adds overhead.  

**Pitfalls:** Agents can go out-of-control: too many steps, too long to finish. That’s why set strict step/time limits. A known issue: loops not terminating. For example, without checks an agent could repeatedly re-call a tool. Always program a safety break. Quoting OpenAI advice: *“Count each call… Stop if… the response is incomplete. Tell the caller why you stopped.”*. Also, mismatched checks: trusting LLM output blindly can fail. Always validate (e.g. JSON schemas) before proceeding.

## 8. Evaluations and Guardrails

**What it is:** Evaluating an agent means defining **success criteria** and testing it systematically. Write clear criteria (which could be “does the report include X charts?”, or “did it follow policy Y?”). Before adding new features, build a *test set* of at least ~20 cases that capture expected inputs and outputs (like unit tests). Run the agent on these to ensure no regressions. Also save execution **traces** (complete transcripts of agent runs) to analyze failures. Recognize that this test set can’t catch everything – after deployment, monitor real-world usage and add new test cases when failures occur. 

**How it works:** Create a table of input scenarios and expected outcomes or checks. For each scenario, run the agent (harness code) and automatically check if success criteria are met. For example, an eval might assert the output JSON has certain keys, or a secondary AI judge could score responses against a rubric. Initially do **offline** evals on the 20 test cases (before features). After deployment, do **online** monitoring: collect conversation logs and flag undesirable behavior (e.g. policy violations or crashes). LangChain’s LLM evals recommend both *“offline (curated) and online (production) evals”*.

**Evidence:** LangChain explains that agent evals use custom checklists: *“many different responses are all acceptable, [so] outputs have to be judged against a description of what ‘good’ looks like”*. They stress using reference-based testing pre-launch and continuous monitoring post-launch.  For example, they say: *“run [the new version] against a saved set of example inputs with known-good answers... If a change made the agent worse, hold the release.”*.  This matches building a 20-case test set. They also note saving error traces and adding them to the test suite (adaptive eval).

**Examples:**  
- *Success criteria:* For a support agent, criteria could include “issue is resolved” and “tone is polite.” Check these by looking for tickets marked solved and scanning replies.  
- *Test cases:* Before updates, gather 20 typical tasks (e.g. different query types or edge cases). Verify each passes.  
- *Monitoring:* After deployment, review logs. If the agent hallucinated a fact, add that scenario to tests or adjust context (for example, adding references to context).  

**Decision (eval scope):** A lead should decide the rigor of testing vs time cost. Writing 20+ cases takes effort but catches many bugs. If precision is critical (e.g. legal assistant), invest heavily in eval. For lower-stakes (simple tasks), a smaller test set might suffice initially. Remember, *no test set covers all possible inputs* – be ready to iterate. When a new failure mode appears, your fixes should match it: for example, if the agent misunderstood a document, you might add more context or examples to your prompt as a fix. 

**Pitfalls:** Over-reliance on fixed tests can miss creative failures. Agents “fail in new ways” (hallucinate, break policies), so human review of logs is essential. Also avoid training on your test set (“double dipping”): build the test cases before you tune the agent to ensure they’re unbiased. One insightful point from LangChain: *“Agents are unusually hard to evaluate… [because] there is often no single correct answer.”*. Thus, success criteria often need human judgment or flexible scoring, not exact-match.  

---

## Tools this week

- **VS Code:** IDE for writing agent code.  
- **Claude Code or OpenAI Codex:** LLM tools for coding (GitHub Copilot-style).  
- **Python starter repo:** A codebase to build our agent harness and prompt files.  
- **LangChain or similar SDK:** (not listed, but implied by LLM evals).

---

## Appendix A: Source Ledger

- IBM: *What is a Context Window?* (IBM Think, 2024) – explanation of context windows.  
- Anthropic Claude Docs: *Context windows* and *Effort* parameter.  
- IBM: *What is LLM Temperature?* (IBM Think, 2024) – definition of temperature and its effect.  
- OpenAI API docs: *GPT-4.1 mini* (model card) – context size and pricing.  
- OpenAI blog: *Introducing GPT-4.1* (Apr 2025) – 1M context window; mini/nano cost and speed.  
- OpenAI blog: *Introducing GPT-6.3 Astra* (Aug 2026) – token pricing (for later context).  
- Wikipedia: *Large Language Model* (Dec 2026) – “software harness… provides memory and tools.”  
- IBM (Cole Stryker): *What Are LLMs?* (2026) – describing agentic systems.  
- OpenAI API Guide: *Function calling* (2026) – tool calling flow and example.  
- OpenAI API Code Example: *Function calling (Python)* – agent loop code.  
- IBM Think / Wikipedia: *LLM evaluations and benchmarks* (LangChain blog, 2026) – agent eval process (test sets).  
- Professor Drake blog: *Systemic Multi-Agent Workflows* (Dec 2026) – one-off prompts vs agent workflows.  

*All citations accessed 2026-12-28.*

## Appendix B: Claims Audit

- **LO1 (LLM behavior):** Supported. Context window limits are described by vendors. Effort (non-determinism) control via temperature/effort is documented. Token cost pricing is given by OpenAI docs. Smaller models being faster/cheaper is noted. 
- **LO2 (What is an agent):** Supported. Agents = model+tools+memory per IBM and Wikipedia. Distinction from chat fixed workflow is described implicitly: LLM alone vs with tools.
- **LO3 (Agent loop in code):** Partly supported. OpenAI docs outline the multi-step agent loop. Example code shows it. *However*, the claim “three ways a run ends (done, give up, hand back)” wasn’t found in sources.
- **LO4 (Tools & structured outputs):** Supported. Tool definitions with schemas are in OpenAI docs, flow of tool calls and outputs. Handling failures via limits/timeouts is advised. Schema checking and malformed output handling are standard practice (implied by docs), but no direct citation for error handling.
- **LO5 (Task vs goal; TCR vs GCS):** Partly supported. The need to differentiate one-off vs long-running work is supported by practitioner blog. The specific terms TCR/GCS come from course material (no external source). The idea matches recommended structure in agent prompts.
- **LO6 (GCS prompt components, versioning):** Not directly supported by sources. We assume the seed template defines GCS. Versioning prompts is logical but no citation found.
- **LO7 (When a harness is needed):** Supported by implication: agents require harnesses, simple prompts do not. OpenAI tool doc suggests limit checks in harness. The concept is broad, supported by examples. 
- **LO8 (Agent evals):** Supported. LangChain discusses building test sets of examples before deployment. It notes that multiple outcomes can be acceptable (so evaluate against criteria). Test set covers part of problem – standard software testing logic; catching out-of-set failures by context or updates is from industry practice. The specific “20 cases” number is not from a source, but the idea of a substantial initial test set is advised.

## Appendix C: Limitations and Unread Sources

- **Sources unread:** None left (we examined vendor docs, IBM, Wikipedia, LangChain blog, Professor Drake).
- **Source disagreements:** None found. All sources concur that more tokens/context gives diminishing returns, and trade-offs exist between cost and performance. 
- **Unsupported claims:** 
  - *From LOs:* The “three ways a run ends” (done, give up, hand back) is course phrasing without a direct source. Also, TCR/GCS terms and the idea of versioning prompts are course-specific and not directly documented publicly.  
  - *Other conceptual claims:* Task vs goal dichotomy (TCR vs GCS) is inferred; no external authority defines it. The spec’s numeric example (20 test cases) is arbitrary (LangChain suggests curated sets but not a fixed number).  
  - See section LO3 and LO5 above.

