# Transcript review, second version: Foundations and Prompting for Agents

Eight videos, 13,420 words, about 79 minutes of teaching at 170 words a minute. The silent intro slot and the spoken outro are extra. Every script passes the checker with 0 errors, and every video is under the 12-minute limit.

Rewritten throughout for a technical audience with a business lens. The rules are in the shared narration guide ("Professional register") and in the MAIA writing additions ("Technical people with a business lens"). The terms each video uses are in [register-revision.md](register-revision.md).

| # | Video | Scenes | Words | Runtime | Words to approve | Sources |
|---|---|---|---|---|---|---|
| 1 | How Models Behave | 11 | 1,716 | 10.1 min | [script](../segment1/source/Segment1_video_script.md) | [sources](../segment1/source/Segment1_video_provenance.md) |
| 2 | What an Agent Is | 9 | 1,510 | 8.9 min | [script](../segment2/source/Segment2_video_script.md) | [sources](../segment2/source/Segment2_video_provenance.md) |
| 3 | The Agent Loop | 10 | 1,661 | 9.8 min | [script](../segment3/source/Segment3_video_script.md) | [sources](../segment3/source/Segment3_video_provenance.md) |
| 4 | Tools and Checkable Output | 10 | 1,729 | 10.2 min | [script](../segment4/source/Segment4_video_script.md) | [sources](../segment4/source/Segment4_video_provenance.md) |
| 5 | Task or Goal | 9 | 1,463 | 8.6 min | [script](../segment5/source/Segment5_video_script.md) | [sources](../segment5/source/Segment5_video_provenance.md) |
| 6 | Prompts for Agents | 10 | 1,738 | 10.2 min | [script](../segment6/source/Segment6_video_script.md) | [sources](../segment6/source/Segment6_video_provenance.md) |
| 7 | A Simple Harness | 10 | 1,750 | 10.3 min | [script](../segment7/source/Segment7_video_script.md) | [sources](../segment7/source/Segment7_video_provenance.md) |
| 8 | Testing an Agent | 12 | 1,853 | 10.9 min | [script](../segment8/source/Segment8_video_script.md) | [sources](../segment8/source/Segment8_video_provenance.md) |

## 1. How Models Behave

**Opening picture:** A vendor demo; one prompt goes to a chat assistant twice, and two different answer cards come back, each marked just as confident

**Open points**

- One brief only: the Chroma result (scene 4), the 80 different outputs (7), the cascade benchmark (10).
- List prices and the five-times output rate are as of December 2026 and will date (8, 9). Token counts per claim are assumed.

**On-screen text that is not in the script**

- Scene 4, caption: Window sizes as listed in December 2026.
- Scene 7, caption: Thinking Machines Lab, September 2025, one open model.
- Scene 9, caption: List prices, December 2026. Assumes 4,000 tokens in and 500 out per claim.
- Scene 10, caption: One 2026 benchmark, school maths questions.

## 2. What an Agent Is

**Opening picture:** On a product shortlist, two systems both carry the label Agent; the first returns one response and stops, the second takes a goal and works through several systems before it returns

**Open points**

- One brief only: agents use about four times the tokens of a chat (8, Anthropic's own data, June 2025); a fixed workflow is easier to audit (6).
- Memory is part of the definition here. OpenAI's guide leaves it out.

## 3. The Agent Loop

**Opening picture:** An incident review; a wrong answer sits at the end of a chain of tool calls, a marker works back along the chain looking for the decision that caused it, and the chain then closes into a loop

**Open points**

- Checked on both vendors' live pages: Anthropic's agent toolkit sets no step limit by default, and OpenAI's stops at ten (8). This can change with a release.
- One brief only: the APEX-Agents figures (9).
- "Most of the engineering effort tends to sit around the loop" (5) is an inference, worded as a tendency.
- The 12-line loop was run with a stand-in model, never against the live API.

**On-screen text that is not in the script**

- Scene 5, caption: field names as documented on 28 December 2026.
- Scene 5, code:

```
def run_agent(request, tools, max_steps=10):
    history = [{"role": "user", "content": request}]
    for step in range(max_steps):
        reply = client.messages.create(
            model="claude-opus-5-6", max_tokens=4096,
            messages=history, tools=tools)
        if reply.stop_reason != "tool_use":
            return reply.stop_reason, reply
        results = run_tools(reply.content)
        history.append({"role": "assistant", "content": reply.content})
        history.append({"role": "user", "content": results})
    return "out_of_steps", reply
```

- Scene 8, caption: default step limits as documented on 28 December 2026.
- Scene 9, caption: APEX-Agents, February 2026. Ranges across models that have since been replaced: 0.0% to 29.8% hit the cap, 40.3% to 62.2% scored zero.

## 4. Tools and Checkable Output

**Opening picture:** An agent's output record travels a dotted path to a finance system; one field is missing and one holds a date where an amount belongs, and the system stops the record

**Open points**

- The OpenAI quote was checked word for word on the live page (9).
- Handing over after the second failure is this module's own rule (8).

**On-screen text that is not in the script**

- Scene 4, code:

```
{ "name": "get_claim", "description": "Returns one expense claim from the claims file. Call it before deciding on a claim. It cannot search by employee name. It changes nothing.", "input_schema": { "type": "object", "properties": { "claim_id": { "type": "string" } }, "required": ["claim_id"] } }
```

- Scene 7, code:

```
{ "claim_id": "204", "amount": 380, "decision": "approve", "policy_rule": "Hotels up to $200 a night" }
```


## 5. Task or Goal

**Opening picture:** Two work requests reach one AI system; the first returns a finished one-page summary at once, the second branches into open paths with no finish marked.

**Open points**

- TCR is Task, Context, Result, as you confirmed.
- One brief only: 41 percent of unstated requirements met (8). Older models, single prompts.
- "Check the specification before you pay for a larger model" (8) is advice with no outside source.

**On-screen text that is not in the script**

- Scene 5, prompt:

```
TASK
List every claim above $500 in this month’s claims file.
CONTEXT
Use the claims file and nothing else.
The table goes to the manager who decides these claims.
RESULT
One table, with one row per claim.
Columns for claim number, category and amount.
Every amount matches the claims file.
```

- Scene 6, prompt:

```
GOAL
Every claim this month has a decision: approve, refuse or hand back.
Stop when every claim has a decision.
Hand back any claim above $500.
CONTEXT
Use the expense policy and the claims file.
Two tools, both read-only. Never pay anyone.
SUCCESS
Each claim has one decision and names its policy rule.
Every claim above $500 went to a person.
The run stopped once every claim had a decision.
```


## 6. Prompts for Agents

**Opening picture:** An agent’s mishandled case sits beside its prompt, a gap lights where the rule should be, and the last edit carries no author and no reason

**Open points**

- The Anthropic quote was checked on its live guide (7).
- One brief only: about 20 percent higher cost from model-written instruction files (6).

## 7. A Simple Harness

**Opening picture:** An agent pilot arrives at a production review carrying only its prompt; the approval stays open because nothing enforces the prompt

**Open points**

- The gate code was run on six cases and gave the right result each time (8).
- One brief only: the $9 and $200 builds, one run of each (9); checks that run in microseconds (8).
- Calculated: 2,000 claims at up to 50 cents is about $1,000 a month (6).

**On-screen text that is not in the script**

- Scene 8, code:

```
ALLOWED = {"get_claim", "check_policy"}

def gate(step, started, spent, next_cost, tool, amount):
    if step >= 8 or time.monotonic() - started > 60:
        return "stopped: steps or time"
    if spent + next_cost > 0.50:
        return "stopped: budget"
    if tool not in ALLOWED:
        return "blocked: tool"
    if amount > 500:
        return "hand_back"
    return "allow"
```


## 8. Testing an Agent

**Opening picture:** A product review; one clean demo run sits beside an empty failure-rate gauge, then a batch of test cases fills the gauge while live inputs beyond the batch stay unmeasured

**Open points**

- Calculated: the 70 to 97 percent interval, and 60 to 600 wrong decisions a month (7).
- The agent's mistakes on claims 231 and 219, and the three-runs rule, are illustrative (5, 6, 9).
- The closing scene still addresses three readers: a workflow owner, a developer or analyst, and a technical lead (11).

**On-screen text that is not in the script**

- Scene 7, caption: 95% confidence interval for 18 passes in 20 cases, Wilson method.
