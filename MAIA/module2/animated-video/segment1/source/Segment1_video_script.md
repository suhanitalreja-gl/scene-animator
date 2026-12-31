# Video script: Segment 1

Introduces the research agent as the agent loop with a plan at the start, documents in the middle and a citation on every claim.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "BrowseComp" is read "browse comp". "Nvidia" is read "en VID ee ah". "AI-Q" is read "A I Q". "RAG" is read as the word "rag".
- "Chief financial officer" is said once, where the worked example begins, then "finance chief".
- Numbers, percentages and years are written as spoken, for example "April twenty twenty-five".

Pronunciation map (applied to the spoken text only):
- BrowseComp -> browse comp
- Nvidia -> en VID ee ah
- AI-Q -> A I Q

---

## Segment 1: How Research Agents Work
*Source: `Segment1_video.html`*

### Intro (the speaker, on camera)

Hi everyone. A sales team asks a chat assistant which of its target accounts have a new finance chief. The answer is a confident list of names, and nothing shows where any of them came from. If a name is wrong, the team finds out during a call with the customer. A research agent plans the search first, reads the companies' own pages, and cites the page behind each name. In this video, we follow that one question across forty accounts.

### Scene 1: How Research Agents Work

*An answer that cannot be traced cannot support a decision*

A chat assistant answers a question about recent events in fluent paragraphs, and nobody who reads them can say where any sentence came from. The model behind it learned from text that ends at a fixed date, so a statement about last month may be a guess, and the model words a guess as confidently as a fact. This matters as soon as someone has to act on the answer, because we cannot check a statement when we do not know where it came from. A research agent is built for this problem. It finds documents, reads them, and shows where each statement in its answer came from. We know an agent as a model that uses tools in a loop until the work is finished. So what has to change in that loop before we can trace every statement in the answer?

### Scene 2: What this video covers

*Two definitions, one comparison, one question followed through*

Before we can say what changes, we need to define two terms, research agent and citation, because everything after them depends on both. Next, we compare the ordinary agent loop with the loop that a research agent runs. Then we follow one question through the whole process, from the plan, through searching and reading, to a claim with its citation. Finally, we decide when the run should stop, and what the extra searching costs and gives us in return.

### Scene 3: What you will be able to do

*Six abilities these videos build, in order*

Research agents are the subject of all these videos, and by the end you will be able to explain how one works. You will make it answer from your own documents. You will split documents into passages, called chunks, and check that a search finds the right ones. You will choose between three ways to give a model its facts. We can put whole documents in the prompt, let the model search the web, or use retrieval-augmented generation, or RAG, which looks up passages in our documents before the model answers. You will write a research brief, which sets limits on a web search, and a cited report. And you will test a checker that opens each citation, and handle doubtful claims.

### Scene 4: Research agent and citation

*A citation is the address of the passage behind a claim*

A research agent is an agent that answers a question by finding documents, reading them, and showing which passage supports each statement it makes. Each of those statements is a claim, which means it could be true or false. A citation is the address of the exact passage behind one claim: the document or web page, and the place inside it. The exact place matters, because a link to a long document leaves us to search all of it, while the address of a passage lets us read those lines and compare them with the claim. Consider a sales team that asks which of its forty target accounts appointed a new chief financial officer this year, because it wants to contact those companies first. The agent opens one company's announcement, reads the sentence that names the new finance chief, and attaches the address of that sentence to its claim. Anyone on the team can now open the page and check. The citation only tells them where to look, so somebody still has to read the passage and decide whether it supports the claim. To produce answers like this one, the agent has to add something to its loop.

### Scene 5: What changes in the loop

*The same loop, with a plan, documents and citations added*

An agent loop is a cycle that the model repeats until the work is finished. The model reasons about what it needs, calls a tool, reads the result, and then either chooses the next step or stops. A research agent runs the same loop with three additions. The first is a plan, which the agent writes before it searches, because a broad question does not tell it what to search for. The second is that the tools bring documents back. An ordinary tool may return a single number or confirm that an action worked, but the model has to read a document and judge it before it can choose the next step. The third is a citation on every claim, because the person who receives the answer did not see the pages the agent read. So for the sales team, the agent plans how to check the forty accounts, reads the companies' own pages, and cites the page behind each appointment it reports. When we evaluate a research agent, we should ask to see all three. The plan comes first, and every later step depends on it.

### Scene 6: Plan the question first

*Smaller questions, a place to look, and a test for done*

Planning means splitting one open question into sub-questions, which are smaller questions that a search can answer. The agent does this first, because a search for the whole question returns pages that each touch a part of it and settle none of it. Next, the agent decides where to look for each sub-question, because an organization's own page is better evidence than a page that repeats it. Then it writes down what would count as done, meaning the evidence that settles that sub-question. Without this test, the agent cannot tell whether to keep searching or stop. For the sales team, the plan has three sub-questions about each account. The first is who the finance chief is now, and the agent looks on the company's leadership page. The second is whether the company appointed that person this year, and the agent looks in its announcements. The third is whether the appointment is permanent, and the announcement itself should say. Each one is done when a page from the company gives the answer. A person can read and correct a plan this short before the agent spends anything on searching. Then the search begins.

### Scene 7: Search, then read the full page

*A preview helps choose a page, and the full page gives evidence*

A search tool returns a list of pages with a short preview of each one, and the agent uses those previews only to choose which pages to open. A preview is cut to a line or two, so it can leave out the very sentence that changes the answer. For that reason the agent works in two steps. First, it searches in broad terms and picks the pages most likely to hold the evidence. Second, it uses another tool to fetch the whole page, and the model reads the full text. If the page settles the sub-question, the agent moves to the next one. If it does not, the agent uses what it learned, such as a name or a date, to write a narrower search. Suppose a preview for one account mentions a new finance chief. The full announcement says that this person joined a subsidiary, so the agent searches again for the parent company's leadership page. An agent that trusted the preview would have reported an appointment that the account never made. With many full pages to read, the agent has to remember where each piece of evidence came from.

### Scene 8: Cite while reading

*Save the passage address with the claim, then keep them together*

When the agent takes a claim from a page, it has to save the address of that passage with the claim, and keep the two together until it writes the report. It reads many pages and shortens them into notes, and a note that keeps the claim but drops the address leaves no way to tell which page it came from. The model may then cite a page that only looks right. So every note contains a claim and its address, and a claim without an address stays out of the report until the agent finds the passage again. For the sales team, one note says that an account has a new finance chief, and gives the address of the sentence that says so. Some systems divide the reading among several agents, and a lead agent combines their notes into the report. Each time notes pass between agents, a citation can be lost. A study published in October twenty twenty-six examined one such system, Nvidia's AI-Q. It traced about eighty-five percent of the errors in the final reports to the lead agent, largely because that agent dropped or altered citations. The figure describes one system, but the risk exists wherever agents pass notes to each other.

### Scene 9: Three ways a run can end

*A step limit, and three endings the reader can tell apart*

A research agent can always run one more search, so the code around the model has to decide when it stops. The code sets a step limit, which is the largest number of steps the agent may take. We keep that limit in code because the model may always judge that one more search is worthwhile. Within the limit, a run can end in three ways. The first is done: the evidence settles every sub-question, and the agent writes the report. The second is give up: the agent cannot find the evidence, or the steps run out, and it says what is missing. The third is hand back: a person needs to judge something, so the agent passes the question on with its notes. For the forty accounts, the agent confirms six appointments from company announcements. For thirty-one accounts, the company's own leadership page shows no change. For the last three, the company's own pages contradict each other, so the agent hands them back, and a person has to judge which page is right. If the agent could only finish with an answer, it would have to guess at those three, and the sales team could not tell those three guesses from the answers for the other accounts, which do have evidence behind them.

### Scene 10: A browser is a small part of it

*The same web test, with a browser added and with an agent*

Web access looks like the feature that turns a model into a research agent, but in one test, giving a model a browser changed very little. The test is BrowseComp, more than twelve hundred difficult web questions that OpenAI published in April twenty twenty-five. OpenAI's chat model of the time answered under one percent of them correctly. With a browser added, the same model still answered under two percent. OpenAI's Deep Research agent, which was trained to reason through a search in many steps, answered about half. These are older systems measured by their own vendor, and the agent had different training as well as a different way of searching, so we cannot say how much each one contributed. The test does show that opening pages is a small part of the work. Something still has to plan the search, read the pages, and decide what to look for next. That extra work costs money, because every step sends more text through the model. Anthropic reported in June twenty twenty-five that its agents typically used about four times as many tokens as a chat, and tokens are the units of text we pay for. So a long run is worth paying for when acting on a wrong answer would cost you more.

### Scene 11: What a research agent does

*Plan, read, cite, and stop for a stated reason*

A research agent therefore runs the agent loop we already know, with documents as its evidence. It plans before it searches, so that each smaller question has a place to look and a test for done. It saves the address of every claim while it reads, because an address lost at that point is hard to recover. And it stops in one of three ways: it reports an answer, it says what it could not find, or it passes the question to a person. A browser alone does none of that work. When you use a research agent, read its plan before you read its answer, because a mistake in the plan carries into everything after it. Check first where the plan tells the agent to look. For many questions at work, that should be your organization's own documents.

### Outro: Key principles

- Plan before searching: Give each smaller question a place to look and a test for done.
- Read the full page: A preview can leave out the sentence that changes the answer.
- Cite while reading: Save the address of the passage together with the claim.
- Three ways to stop: The agent answers, says what is missing, or asks a person.

Known: Forty sales accounts. Unknown: Any open question.

A research agent plans first, so each smaller question has a place to look and a test for done. It reads the full page, because a preview can leave out the sentence that changes the answer. It saves each claim with the address of its passage. The run ends when the agent answers, says what is missing, or hands the question to a person. Our example was forty sales accounts, and the same steps apply to any open question. We can open the page behind each claim and check it.

---
