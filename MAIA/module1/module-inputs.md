# Module inputs: Week 1, Foundations and Prompting for Agents

Profile: maia. This file is the source of truth for the run: the plan follows it, never the sheet or the briefs.

## Week

1

## Week name

Foundations and Prompting for Agents

## Level

Level 1: Single Agent in a Harness

## Learning outcomes

After this week, a learner can:

1 - Explain how LLMs behave (context windows, reasoning effort, non-determinism, token cost), and use this to choose a model tier and effort level on accuracy, cost and speed
2 - Understand how agents extend the core capabilities of LLMs, and what an agent really is: a model in a loop with tools and memory, as distinct from a chat or a fixed workflow
3 - Trace one run of the agent loop in code: reason, call a tool, read the result, decide the next step, stop
4 - Understand how tools let an agent act, and specify a tool by what it can read, do and remember, its inputs and outputs, how it fails, and a structured output that a script can check
5 - Understand the difference between a task and a goal, and why task-oriented work suits a TCR (Task-Context-Result) prompt while goal-oriented agentic work needs GCS (Goal-Context-Success)
6 - Write a GCS prompt for a piece of your own work, with a clear goal, constraints, sources, a definition of success, and a stopping condition or hand-back trigger, and keep it as a versioned file that records why each change was made
7 - Identify examples from your own work where a goal-oriented prompt is enough, and where the work needs an agent in a simple harness with step, time and cost limits and checks on inputs and outputs
8 - Obtain your first understanding of how to evaluate an agent, using written success criteria and a test set of at least 20 cases built before adding features, but also recognise that the test set covers only part of the problem, and so learn how to catch and fix failures outside it (add context, raise effort, update the prompt or harness, or start a new conversation)

## Conceptual topics

1 - How LLMs behave, and choosing a model: context windows, reasoning effort, non-determinism and token cost; capability against cost and speed; when a smaller model is enough
2 - What an agent is: a model in a loop with tools and memory; chat against fixed workflow against agent
3 - The agent loop in code: reason, call a tool, read the result, decide the next step, stop; the three ways a run ends (done, give up, hand back to a person)
4 - Tools and structured outputs: tool definitions, input schemas and tool results; what happens when a tool fails; schemas the next step can check; handling malformed output
5 - Task against goal: one-off prompts against long-running delegated work; TCR for tasks and GCS for goals; labelling your own work as one or the other
6 - Prompt engineering for agents: the GCS pattern; system prompts, instructions and examples; stopping conditions and hand-back triggers; prompts kept as versioned code
7 - A simple harness, and when you need one: where a prompt alone is enough; the tools an agent may use; limits on steps, time and cost; checks on inputs and outputs
8 - Evals and guardrails for this week: success criteria you can check in a few minutes; a first test set before features; saved runs (traces); what a test set cannot tell you; matching the fix to the failure

## Tools

VS Code, Claude Code or Codex, Python starter repository

## Hands-on exercises

1. Refund Decision Agent
Function: Customer Operations
P: An online retailer's support team handles refund requests by hand. Most are clear-cut cases the refund policy already settles, and the hard ones wait behind them.
D: A refund policy, an orders file with order dates, amounts and delivery status, and 20 refund requests with the expected decision for each.
A: Direct the coding agent to build an agent with two tools: look up an order, and check a request against the policy. Set a stop condition: approve, refuse, or escalate to a person when the policy does not settle the case or the amount is above a set limit. Have the agent return each decision as structured output with the policy clause behind it, and keep the system prompt in its own versioned file. Run all 20 requests, save each run, and compare the decisions with the expected ones.
O: A working refund agent in the starter repository, its versioned prompt file, saved runs for all 20 requests, and a results table marking each decision correct, wrong or escalated.

2. Harness Stress Test
Function: Customer Operations
P: The refund agent works on clean requests, but a real queue holds requests with missing order numbers, duplicate claims and customers who argue with the policy.
D: The Refund Decision Agent from Exercise 1, plus 8 awkward requests: missing order IDs, a duplicate refund, an order that does not exist, and a request that tries to override the policy.
A: Run the 8 requests with no harness changes and record what breaks. Then have the coding agent add a step limit, a cost limit, an input check that rejects requests without an order ID, and an output check that refuses any decision without a cited policy clause. Change one line of the prompt, record the reason in the prompt file's version notes, and rerun all 28 requests to confirm nothing that passed before now fails.
O: The updated harness, a before-and-after table for the 8 awkward requests, the prompt version notes, and a regression run across all 28 requests.

## Mentored Learning Session (MLS) Case Studies

1. Choosing the Model for an Invoice Query Agent
Function: Accounts Payable
P: An accounts payable team answers supplier questions about invoice status all day, and the team lead wants an agent that handles the routine ones without running up model costs.
D: An invoice ledger file, a log of 30 supplier questions with expected answers, and the team's response-time target.
A: Build a one-tool agent live that looks up invoice status and answers in a fixed structure. Run the 30 questions on a larger and a smaller model, compare accuracy, cost and speed from the saved runs, and decide which model the agent should use. Discuss where the smaller model fails and whether a harness check would catch it.
O: A working invoice query agent, a model comparison table across the 30 questions, and a one-paragraph model choice with its reasoning.

## Take-home

1. Leave Request Agent
Function: Human Resources
P: An HR operations team approves annual leave by hand against a policy with carry-over rules, blackout dates and team cover limits.
D: A leave policy, a leave balances file, a team calendar with blackout dates, and 20 leave requests with expected decisions.
A: Direct the coding agent to build an agent with at least two tools, structured output and a stop condition that escalates any request the policy does not settle. Keep the system prompt as a versioned file, and write the 20-case test set before adding any feature. Run the test set, save the runs, fix one failure through the prompt or the harness, and rerun.
O: The repository with the agent, prompt file and saved runs, and one PDF holding the test results before and after the fix and a note on what changed and why. 5 marks: 3 for the working agent and harness, 2 for the test set and results.
