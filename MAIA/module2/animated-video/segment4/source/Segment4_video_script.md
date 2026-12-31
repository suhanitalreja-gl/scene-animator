# Video script: Segment 4

What each stage of search adds, and how to tell whether the search or the answer is at fault.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "F-217" is read "F two one seven". "Anthropic" is read "an THROP ik".
- Percentages, counts and years are written and read in words.

Pronunciation map (applied to the spoken text only):
- F-217 -> F two one seven
- Anthropic -> an-THROP-ik

---

## Segment 4: Finding the Right Passage
*Source: `Segment4_video.html`*

### Intro (the speaker, on camera)

Hi everyone. When an agent gives a wrong answer, it is tempting to rewrite the prompt. If the search never found the right page, that work changes nothing, and people keep acting on wrong answers while we do it. This video explains how an agent searches by meaning and by exact words, and how a second pass puts the best passages first. We follow a technician's question about a faulty press, and we work out whether the search failed or the model did.

### Scene 1: Finding the Right Passage

*The answer was wrong because the page never arrived*

An agent can give a fluent, wrong answer while the correct page sits in its own index, the store of passages it searches. The team reads the answer, blames the prompt and keeps rewriting it. The answer stays wrong, because the model never received the page. The step that failed came earlier. We call it retrieval: the search that picks a few passages out of thousands and hands them to the model. The model works from those passages, so a page the search missed cannot inform the answer, however well we word the prompt. Good retrieval usually runs in stages, and each stage finds or sorts passages in a different way. So we need to know what each stage adds, and we need a way to settle one question. When an answer is wrong, did the search fail, or did the model?

### Scene 2: What this video covers

*What the search does, and how to check it*

To tell those two failures apart, we first need to know what the search does before the model writes anything. We start by defining two terms, embedding and vector search, which together let an agent find passages by their meaning. Next, we pair that with a search for exact words, because the two methods have different strengths. Then we put the best passages first, so that the model reads the most useful ones. Finally, we separate retrieval failures from answer failures, using a small test that shows which of the two we have to fix.

### Scene 3: Embedding: meaning as numbers

*Texts with similar meanings sit close together*

People rarely use the same words as the document they need, so a search needs some way to compare meanings. An embedding provides it. An embedding is a list of numbers that a model produces from a piece of text, and those numbers represent what the text means. We can treat the numbers as a position on a map. Texts with similar meanings get similar numbers, so they sit close together, and texts about different things sit far apart. This matters because software can measure the distance between two positions, and that distance tells it how closely two meanings match. Consider three phrases from a factory's maintenance work. “Halts partway” and “interrupted cycle” share no words, yet they can describe the same event, so they land close together. “Oil change schedule” is about something else, and it lands far away. Once every passage has a position, a search can find similar meanings by looking for the passages nearby.

### Scene 4: Vector search finds the nearest

*The question gets a position, and the closest passages return*

Vector search turns the question into an embedding and returns the passages whose embeddings sit closest to it. The work happens in two parts. Before anyone asks anything, an embedding model gives every passage its position, and the system stores those positions in the index. When a question arrives, the same model gives the question a position too, and the search returns the nearest passages, perhaps the closest five. The question and the passage do not have to share a single word, because the search compares only their positions. Consider a maintenance technician who asks an agent why the press halts partway and shows fault F-217. The manuals never say “halts partway”. They call it an interrupted cycle. Vector search still returns the pages on interrupted cycles, because the question and those pages describe the same behavior. So embeddings let people ask in their own words and still reach the right pages.

### Scene 5: When exact words found more

*One study compared both searches on financial documents*

Searching by meaning looks like an upgrade on keyword search, the older method that ranks passages by the exact words they share with the question. On some documents, though, the older method finds more. A study from April twenty twenty-six compared the two on financial documents. Other researchers have yet to review it. Each test question needed certain passages, and the study measured what share of those passages appeared among the first five results. Keyword search found about sixty-four percent of them. Search by meaning, using a commercial embedding model, found about fifty-nine percent. A probable reason is that financial questions depend on exact names, dates and figures, and keyword search looks for exact matches. This is one study of one kind of document, so we cannot conclude that keyword search wins everywhere. We can conclude that a search by meaning alone may miss passages that exact words would find. When the same study ran both searches and merged the results, it found more than either one did alone.

### Scene 6: Run both searches and merge

*Each search finds pages that the other one misses*

The two kinds of search miss different things, so we run both on every question and combine what they return. Search by meaning is weak on codes, part numbers and names. An embedding represents the subject of a text. Two different fault codes have the same subject, a fault in a machine, so their embeddings are very similar and the search struggles to tell them apart. Keyword search finds a code easily, because it looks for the same characters. Its weakness is a page that describes the problem in other words. When both run, each search returns its own list, and the system merges the two lists and removes the duplicates. The price is a second index to build and maintain. In the technician's case, search by meaning returns the pages on interrupted cycles, but it misses the page that names F-217. Keyword search finds that page, because the same code appears in the question and in the manual. Between them, the two searches have found what the technician needs. The merged list is long, however, and the most useful page could be anywhere in it.

### Scene 7: Reranking the shortlist

*A second model puts the best passages first*

Reranking is a second pass over that merged list, our shortlist, and it puts the most relevant passages first. The first search has to be fast, because it covers every passage in the index, and that speed makes it rough. It relies on positions and word lists that the system stored before anyone asked this question. A reranker is a slower, more careful model. It reads the question and one passage together, and it scores how well that passage answers that question. It does this for every passage on the shortlist. The system then sorts the passages by score and gives only the best few to the model. In the technician's case, several general pages on interrupted cycles may come ahead of the page that names F-217. The reranker reads each one with the question, and the page about this fault moves to first place. Reranking has two limits. Every question now waits for one more model call, and we pay for that call. A reranker also sorts only what it receives, so it cannot recover a page that both searches missed.

### Scene 8: Fewer passages missed

*Anthropic measured the misses as it added each stage*

Each stage we add should reduce the share of needed passages that never reach the model, and we can measure whether it does. Anthropic published its own test of these stages on code, fiction and scientific papers. It measured the share of needed passages that were missing from the first twenty results. The starting point was embeddings alone, which missed five point seven percent. Anthropic then attached a short note to each passage, explaining where it fits in its document, and ran keyword search as well. The misses fell to two point nine percent. With reranking added, they fell to one point nine percent, about a third of the starting figure. This is a company's own test, on its own choice of documents and with models from twenty twenty-four, so the gain on our documents may be different. The method is still the one to copy. We add one stage, measure the misses again, and keep the stage only when the improvement is worth its cost. Whoever approves the budget for a search system can ask for that measurement.

### Scene 9: Which step failed?

*Check the passages first, then judge the answer*

Even a search with every stage in place will sometimes miss, so a wrong answer can have two different causes. A retrieval failure means that the right passage never reached the model. An answer failure means that the passage did reach the model, and the model misread it, ignored it or claimed more than it says. Both produce a wrong answer, but each needs its own repair. To tell them apart, we ask whether the right page was among the passages the search returned. If the page is missing, we fix the search, for example by adding keyword search. If the page is there, we fix the answer, by changing the prompt or the model. Suppose the technician's agent searches by meaning alone and gives the wrong cause for the fault, because the page on F-217 is missing from its passages. A new prompt cannot help, because the model never saw that page. So we check the passages first and judge the answer second. The measure for that first check is recall: the share of the needed passages that the search returned.

### Scene 10: Count how often the page arrives

*A few lines of code measure the search on its own*

Recall gives us a number to compare each time we change the search. To measure it, we write a set of test questions, and someone who knows the documents marks the correct page for each one. The code then does three things. First, it runs the search for each question and keeps the top five pages. Second, it checks whether the marked page is among those five, and counts a hit when it is. Third, it divides the hits by the number of questions, and the result is the recall. Suppose we mark thirty questions on the technician's manuals. Search by meaning alone returns the right page for nineteen of them. With keyword search and reranking added, that rises to twenty-six. The remaining four are retrieval failures. We then read the answers to the twenty-six, and three are wrong even though the model had the right page. Those three are answer failures. So seven questions still need work, and we know where each one goes. Four go to the person who maintains the search, and three go to the person who maintains the prompt.

### Scene 11: What we established

*Find by meaning and by words, sort, then check*

Embeddings let a search match by meaning, so people can ask in words the document never uses. Keyword search finds the codes and names that embeddings confuse, so we run both and merge the results. Reranking then reads each passage on the shortlist with the question and puts the best ones first. Even so, the right page will sometimes be missing, so we check the passages before we judge the answer. If the page is missing, we repair the search. If it is there, we repair the prompt or change the model. One habit follows from this. When an answer is wrong, open the passages the model received before you change the prompt. All of this assumes that the question needs a search, and some questions need no search at all.

### Outro: Key principles

- Use both searches: Search by meaning finds paraphrases, and exact words find codes.
- Rerank the shortlist: A reranker reads each passage with the question and sorts them.
- Check passages first: Look for the right page before changing the prompt.
- Measure recall: Mark the correct page for each test question and count the hits.

Known: The press fault. Unknown: Any document set.

A model cannot use a page that the search missed, so we search by meaning and by exact words. A reranker then puts the most relevant passages first. When an answer is wrong, we check the passages before the prompt, and we measure recall on questions with a marked page. We worked through a technician's question about a faulty press, and the same checks apply to any set of documents. We then know whether to repair the search or the answer.

---
