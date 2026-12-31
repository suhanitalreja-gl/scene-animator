# Transcript review: Research and Reporting Agents

All eight videos are ready for approval. No voice, animation or video has been made yet.

| Video | Scenes | Words | Minutes | Planned | Checker errors |
|---|---|---|---|---|---|
| 1. How Research Agents Work | 11 | 1,884 | 11.1 | 9.3 | 0 |
| 2. Answers From Your Documents | 10 | 1,750 | 10.3 | 8.8 | 0 |
| 3. Choosing Your Chunks | 10 | 1,739 | 10.2 | 8.8 | 0 |
| 4. Finding the Right Passage | 11 | 1,760 | 10.4 | 9.7 | 0 |
| 5. Prompt, RAG or Web | 10 | 1,760 | 10.4 | 8.8 | 0 |
| 6. The Research Brief | 9 | 1,558 | 9.2 | 7.9 | 0 |
| 7. Written for One Reader | 10 | 1,721 | 10.1 | 8.8 | 0 |
| 8. Testing the Citation Checker | 12 | 1,850 | 10.9 | 9.9 | 0 |

Total: 82.5 minutes, against 72 planned. Every video is under the 12-minute limit. The times leave out the 30-second blank intro slot and the 30-second outro.

## Review rounds

Five rounds were run, each with fresh reviewers reading all eight transcripts.

| Round | Reviewers | Findings |
|---|---|---|
| 1 | Narration rules; first-time listener; facts against the research | 39, two of them duplicates |
| 2 | Rules and consistency; first-time listener | 18 |
| 3 | One, covering everything | 1 |
| 4 | One, covering everything | 2 |
| 5 | One, covering everything | No flaws |

All were fixed except one round 1 suggestion, to reword the "Known / Unknown" lines in the outros: they are a fixed part of the template. No flaw is left open, and no word has changed since round 5.

## 1. How Research Agents Work

- Transcript: [Segment1_video_script.md](../segment1/source/Segment1_video_script.md)
- Sources: [Segment1_video_provenance.md](../segment1/source/Segment1_video_provenance.md)
- Flag: One source only: the BrowseComp results, the 85% of errors traced to AI-Q's lead agent, and Anthropic's four-times token figure. The narration states the limits of each.
- Flag: Outro is 90 words (target 65 to 88).

On screen in scene 9, "Three ways a run can end" (not in the transcript file):

```
plan, notes = model.plan(question), []
for step in range(step_limit):
    action = model.next_step(plan, notes)
    if action == "done":
        return write_report(notes)
    if action == "give up":
        return say_what_is_missing(notes)
    if action == "hand back":
        return ask_a_person(notes)
    notes.append(run_tool(action))
return say_what_is_missing(notes)
```

## 2. Answers From Your Documents

- Transcript: [Segment2_video_script.md](../segment2/source/Segment2_video_script.md)
- Sources: [Segment2_video_provenance.md](../segment2/source/Segment2_video_provenance.md)
- Flag: The Stanford figure (more than 17%) comes from one research file and describes 2024 products; the narration says so.
- Flag: Section 6.1 (proof of purchase) is invented for the example.

On screen in scene 7, "What the model receives" (not in the transcript file):

```
Answer only from the passages below.
Cite the section for every claim.
If the passages do not settle the question, say "not in the documents".
[Section 4.2] Door seals on the K4 dishwasher are covered for 24 months from purchase.
[Section 6.1] Every warranty claim needs proof of purchase.
Question: The door seal on a K4 failed after 18 months. Does the warranty cover it?
Answer: Yes. The warranty covers K4 door seals for 24 months from purchase [Section 4.2].
```

## 3. Choosing Your Chunks

- Transcript: [Segment3_video_script.md](../segment3/source/Segment3_video_script.md)
- Sources: [Segment3_video_provenance.md](../segment3/source/Segment3_video_provenance.md)
- Flag: The German statutes study and the Chroma test each come from one research file.
- Flag: Our own advice, with no outside source: a gap of one or two questions in twenty is too small to trust.
- Flag: The eight-week leave deadline and the three missed questions are invented for the example.

## 4. Finding the Right Passage

- Transcript: [Segment4_video_script.md](../segment4/source/Segment4_video_script.md)
- Sources: [Segment4_video_provenance.md](../segment4/source/Segment4_video_provenance.md)
- Flag: Our inference, spoken as "a probable reason": why exact-word search found more on financial documents.

On screen in scene 10, "Count how often the page arrives" (not in the transcript file):

```
def recall_at_5(tests, search):
    hits = 0
    for t in tests:
        top_five = search(t["question"])[:5]
        if t["correct_page"] in top_five:
            hits += 1
    return hits / len(tests)
```

## 5. Prompt, RAG or Web

- Transcript: [Segment5_video_script.md](../segment5/source/Segment5_video_script.md)
- Sources: [Segment5_video_provenance.md](../segment5/source/Segment5_video_provenance.md)
- Flag: The monthly costs are December 2026 prices for one mid-priced model and will date. Our own arithmetic: about 8 million tokens for 900 leases, and $10 at ten questions.

## 6. The Research Brief

- Transcript: [Segment6_video_script.md](../segment6/source/Segment6_video_script.md)
- Sources: [Segment6_video_provenance.md](../segment6/source/Segment6_video_provenance.md)
- Flag: "Neither tool has a setting for the publication date" (Anthropic, OpenAI) was true on 2026-12-31 and may change.

On screen in scene 4, "Four lines, four reasons" (not in the transcript file):

```
Question
Which government charger grants can our three depots apply for this quarter?
Source authority
Official government and local authority sites
Time window
Pages updated in the last 90 days
Exclusions
Installer blogs, comparison sites and closed schemes
```

## 7. Written for One Reader

- Transcript: [Segment7_video_script.md](../segment7/source/Segment7_video_script.md)
- Sources: [Segment7_video_provenance.md](../segment7/source/Segment7_video_provenance.md)
- Flag: The 51.5% audit is from 2023; the narration says the products have changed.
- Flag: The report's findings are invented for the example.

On screen in scene 5, "How the report opens" (not in the transcript file):

```
For Priya Nair, head of the data platform team
Should we upgrade the reporting warehouse to version 9 this quarter?
We recommend waiting one quarter.
1. Month-end dashboards loaded more slowly in our trial. [Trial results]
2. Version 8 is supported until the end of next year. [Support calendar]
3. The billing connector is supported in version 9. [Release notes]
Not confirmed
We could not confirm the price of version 9 after this quarter.
```

## 8. Testing the Citation Checker

- Transcript: [Segment8_video_script.md](../segment8/source/Segment8_video_script.md)
- Sources: [Segment8_video_provenance.md](../segment8/source/Segment8_video_provenance.md)
- Flag: The 27% figure is about software faults and is spoken only as a comparison.
- Flag: All checker scores are invented for the example.

On screen in scene 5, "The checker in ten lines" (not in the transcript file):

```
def check(claim, url, quote):
    page = open_page(url)
    if page is None:
        return "unreachable"
    passage = find_passage(quote, page)
    if passage is None:
        return "passage missing"
    if judge(claim, passage) != "supports":
        return "unsupported"
    return "confirmed"
```
