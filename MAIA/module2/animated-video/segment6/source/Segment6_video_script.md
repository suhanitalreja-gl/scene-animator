# Video script: Segment 6

How four written lines turn an open question into a bounded web search, which of them the tool enforces, and how the pages are checked before the agent answers.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- Always say the full phrase "research brief", never the word "brief" alone.
- "RAG" is read as one word, "rag". "OpenAI" is read "open A I". "Anthropic" is read "an-THROP-ic".
- Numbers are read in words. The year is read "twenty twenty-three".

Pronunciation map (applied to the spoken text only):
- RAG -> rag

---

## Segment 6: The Research Brief
*Source: `Segment6_video.html`*

### Intro (the speaker, on camera)

Hi everyone. When we send an agent to the web with a loose question, it can build a confident answer on a sales page, a forum post and a funding scheme that has already closed. A team may plan its budget around that answer before anyone opens the pages. A research brief lowers that risk, because it sets the limits before the search starts. We write one for a fleet manager looking for charger grants, then check the pages that come back.

### Scene 1: The Research Brief

*A confident answer can rest on three weak pages*

An agent that searches the public web needs to know which pages to trust, and an open question does not tell it. A research brief does, and without one the search can go badly wrong. Suppose a company asks which public funding it can claim. The answer comes back confident and well written, and then someone opens the pages behind it. The first is a marketing page from a company with something to sell. The second is a forum. The third describes a scheme that closed last year. A team that acts on that answer plans its budget around money nobody will pay. The agent did what we asked, because the question never said which pages to trust, how recent they had to be, or what to leave out. A research brief puts those limits in writing before the search starts. So how do we write one, and which of its limits will the search tool apply for us?

### Scene 2: What this video covers

*From the written limits to a cited answer*

The trouble in that answer began before the search did, so we start with the written limits and work forward to the pages. First, we define two terms, research brief and source authority. Second, we build a research brief one line at a time, with the reason for each line. Third, we separate the limits a search tool enforces from the ones we only ask for in the prompt. Fourth, we check the pages that come back. The agent then answers from them using retrieval-augmented generation, or RAG, the same steps it uses on a company's own documents.

### Scene 3: A search with limits

*A research brief sets the limits before the search starts*

A research brief is a short written instruction that sets the limits of a web search before the search starts. Anyone can publish on the web, so a search without limits can return any page that mentions the subject. The research brief writes down four things: the question to answer, the source authority, the time window, and the exclusions, which are the pages to leave out. Source authority means the publishers we accept as evidence for this question. It depends on the question, because a publisher can be reliable on one subject and a poor guide to another. Consider a fleet manager who plans chargers for electric vans at three depots, and asks which public grants are open. A government department has authority on that question, because it sets the rules of its own grants. A company that installs chargers does not, because it repeats those rules second-hand and has chargers to sell. Once all four are written down, the agent searches a small part of the web, and we know in advance what kind of page belongs there.

### Scene 4: Four lines, four reasons

*Each line keeps out one kind of weak result*

Each line of a research brief is there to keep out one kind of weak result. The first line is the question, and it should name the decision we have to make, because a broad question brings back general articles. The fleet manager writes, "Which government charger grants can our three depots apply for this quarter?" The second line is the source authority, and it keeps out pages written by people who are selling or guessing. For the grants, that means official government and local authority sites. The third line is the time window, which sets how old a page may be. We need it because a page can stay online for years after its facts have changed. The fleet manager asks for pages updated in the last ninety days. The fourth line is the exclusions, the kinds of page we already know we do not want, named so that the agent does not have to guess. Here they are installer blogs, comparison sites and closed schemes. Closed schemes need their own mention, because an official page can be recent and still describe a grant that no longer takes applications.

### Scene 5: A limit or a request

*The tool enforces some lines, and the prompt only asks for others*

All four lines of the research brief read like firm limits, but the search tool enforces only some of them. We can enforce source authority. The web search tools from Anthropic and OpenAI accept a list of allowed sites as a setting, and the tool then turns away pages from every other site. The time window is different. Neither tool has a setting for the publication date, although some search services do offer one. The ninety-day line therefore goes into the prompt as a sentence. The model tries to follow it, but an older page can still get through. So the allowed sites are a limit, and the date is a request. Exclusions can be either. A tool can block a site by its address, but a closed scheme can only be described in the prompt. The list of allowed sites also has a cost. A short list gives us pages we trust more, and it misses any useful site we did not add. An open search finds more pages, and we then judge each publisher ourselves. Whatever the tool does not enforce, we check after the pages arrive.

### Scene 6: Check the pages first

*Three checks come before the agent answers anything*

Since some of the limits are only requests, the agent collects pages first and answers only after we have checked them. It begins with short, broad searches to see what exists, then runs narrower ones. We cap how many searches it runs and how many pages it opens, to control the cost. A search result is only a short preview, so the agent opens the full page before anyone judges it. Each page then faces three checks taken from the research brief. The first asks whether we accept the publisher, the second whether the page is recent enough, and the third whether it is something we chose to exclude. Suppose the fleet manager sets no list of allowed sites for the first search, to learn which sites exist. Fourteen pages come back. Nine of them are from official sites. Six of those nine were updated in the last ninety days. Five of those six describe a scheme that is still open, and the agent may use only those five. We drop every other page before the agent writes a word, so none of them can shape the answer.

### Scene 7: A page is text to read

*A web page can carry instructions aimed at the agent*

Even a page that passes every check can cause harm, because the agent reads everything written on it. Someone can hide an instruction to the agent inside a web page. The model receives our request and the page together, all of it as text, so it can mistake the page's instruction for ours and follow it. Security researchers demonstrated this in twenty twenty-three. They planted instructions in web pages, and those instructions overrode the developer's own prompt and could be used to steal passwords. Their work shows that the attack is possible, and it does not tell us how often it happens. We therefore handle every page from the web in two ways. First, we treat it as text to read, and nothing in it counts as an instruction. Second, because the model can still be fooled, the agent gets no private data while it reads the pages, and no tool that can send a message, change a record or use a password. Suppose one of the grant pages says to email the depot's bank details to a stranger. The model may believe it, but it has no email tool and has never seen the bank details, so it cannot send them.

### Scene 8: The same steps from here

*Checked pages join the documents we already search*

With the pages checked and kept as plain text, we can add them to the documents the company already searches. The agent uses RAG, as it does for those internal files. We switch off its web tools for this step, and it still has no tool that can send a message. With no tool for passing private information to anyone outside, it can now search the company's own files as well. Our code splits the pages into short passages and puts them into a search index. The agent then finds the passages that match the question. The model writes its answer from those passages, and cites the page behind each claim. A team that has built these steps for its own documents can use them again, so the new work for the web is the collecting and the checking. For the fleet manager, the five checked pages go into the index that already holds the company's own files, including its notes on the three depots. The answer can then say which grants each depot could apply for, and point to the official page for each one. The steps are the same, and the answer can be only as good as the pages we let in.

### Scene 9: What keeps the search bounded

*Four written lines, then a check on every page*

An open question becomes a bounded search when we write down four things, which are the question, the source authority, the time window and the exclusions. The search tool can enforce a list of allowed sites. A date in the prompt is often only a request, so we check it ourselves. We check every page before the agent uses it, and we treat even a good page as text to read. After that, web pages go through the same steps as our own documents. When you write a research brief, write the exclusions last. Before the real search, run one trial search, look at the pages that should not have come back, and exclude those kinds of page by name. All of these steps give us findings from pages we have checked. Those findings still have to be written up for the person who will act on them.

### Outro: Key principles

- Write four limits: Set the question, source authority, time window and exclusions.
- Know what is enforced: A tool can enforce allowed sites, and a date is often only a request.
- Check before answering: Check the publisher, the date and the exclusions on every page.
- Read, never obey: Treat every web page as text to read, never as an instruction.

Known: Charger grant search. Unknown: Any open web question.

A research brief sets four limits before an agent searches the web. The search tool can enforce a list of allowed sites, and a date in the prompt is often only a request. So we check the publisher, the date and the exclusions before the agent answers. We treat every page as text to read, never as an instruction. We did this on a search for charger grants, and the same four lines suit any open question. The answer then rests on pages we have checked.

---
