# Video script: Segment 3

How chunk size, overlap and document structure limit what an agent can find, and how to choose between two ways of splitting by testing both.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "Chroma" is read "KROH mah". "HR" is read as two letters.
- Numbers and percentages are spoken in words.

Pronunciation map (applied to the spoken text only):
- Chroma -> KROH mah

---

## Segment 3: Choosing Your Chunks
*Source: `Segment3_video.html`*

### Intro (the speaker, on camera)

Hi everyone. Before an agent can search a long document, software cuts that document into pieces. If a cut separates a table from its heading, the agent can quote a number without knowing what it measures, and an employee may plan around the wrong figure. This video explains how large those pieces should be, how much text they should share, and when to cut at the headings. As an example, we take an HR benefits manual, cut it in two different ways and compare what each one finds.

### Scene 1: Choosing Your Chunks

*A correct number is no use without its heading*

An agent can return the correct number from the correct document and still be no use to the person who asked. This happens when the heading that said what the number applies to was cut away. Before an agent can search a long document, software cuts the document into pieces, and the search returns only those pieces. Engineers call this step chunking. When a cut falls between a heading and its table, the agent can receive a list of numbers with no name. It may then attach the wrong meaning to them, and the person reading the answer has no way to see the mistake. So how should we cut our documents so that each piece still makes sense by itself, and how can we tell that one way of cutting works better than another?

### Scene 2: What this video covers

*Three terms, three choices and one test*

We can answer both questions by looking at the settings that control the cutting, and then at a way to test them. First, we define three terms: chunk, chunk size and overlap. Second, we weigh small chunks against large ones, and see how overlap protects a sentence that falls across a cut. Third, we split a document at its own headings and sections. Finally, we compare what each approach retrieves, using the same questions for both, because that comparison is how we choose between them.

### Scene 3: Chunk, chunk size and overlap

*The search can return only the chunks we create*

Chunking takes place before anyone asks a question. Software cuts each document into pieces and stores them in an index, the collection the agent searches. Each of those pieces is a chunk, and every search result is one of these chunks. If a cut separates two facts that belong together, the search may return one without the other, and the agent may answer without the missing fact. Chunk size is the length of each piece. We measure it in tokens, the units of text a model reads, and a token is usually a word or part of a word. Overlap is the amount of text that two neighboring chunks share, so each chunk begins by repeating the end of the one before. Consider an HR team whose agent answers staff questions from a benefits manual of a hundred and forty pages, covering twelve offices. One chunk might hold three paragraphs about dental insurance, and the next might repeat the last of them before moving on to pensions. The team sets the size and the overlap before the agent answers anything, so we need to know what each choice costs.

### Scene 4: Small chunks against large chunks

*Small chunks match closely, and large chunks explain more*

The size of a chunk affects how closely it can match a question, and how much it explains once the agent receives it. The search compares the question with each chunk as a whole. A small chunk covers one point, so when that point answers the question, the match is close. Its weakness is lost context, because the text that says what the point refers to may be in another chunk. A large chunk keeps that text. But it also covers many other subjects, and they dilute the match, so the search can pass over the one line we need. When the search does return a large chunk, we pay the model to read all of it. Suppose an employee asks how long parental leave is in Lisbon. A very small chunk might say only “Lisbon, twenty weeks”, and nothing in it mentions parental leave. A ten-page chunk would hold the full answer, along with pension and dental rules for every office. So we want chunks small enough to match one question and large enough to make sense alone. Even at a sensible size, though, a cut can fall in the wrong place.

### Scene 5: How overlap saves a sentence

*The next chunk starts a little before the last one ended*

A splitter that works by length counts tokens and cuts when it reaches the limit, even if it is halfway through a sentence. Overlap protects that sentence. First, the splitter fills one chunk up to the limit and cuts. Then it steps back by the overlap we chose, and starts the second chunk there. If that step reaches the beginning of the cut sentence, the second chunk holds the whole sentence. In the benefits manual, a sentence might say that staff must request parental leave in writing, at least eight weeks before the birth. If the cut falls after “in writing”, the first chunk loses the deadline, and the second gives a deadline without saying what it is for. With overlap, the second chunk starts earlier and holds both. Some products choose these settings for us. OpenAI's hosted document search uses chunks of eight hundred tokens with four hundred of overlap unless we change it, so neighboring chunks share half their text. We should test a default like that, because nobody chose it with our documents in mind. Overlap also reaches back only a fixed distance, so it can still miss a heading further up the page.

### Scene 6: Cutting where the document divides

*Each section stays together with its own heading*

Most business documents already show where one subject ends and another begins, through headings, sections and numbered clauses. When we split by structure, we cut at those points, so each section becomes a chunk and keeps its own heading. A splitter that works by length ignores headings, so it can put a heading in one chunk and its table in another. In the benefits manual, a table headed “Parental leave by office” gives twenty weeks for Lisbon and twenty-six for Dublin. If we cut by length, the agent may receive those numbers without the heading, and they could describe any kind of leave. If we cut by section, the heading and the table arrive together. One study tested this on German statutes. Chunks that followed the law's own subsections brought back more of the right passages than chunks of a fixed length. Other researchers have yet to review that study. Statutes number every clause, which suits this method. A scanned file with no clear headings gives the splitter nothing to follow. For chunks that lack context, a model can write a line saying where each one came from, and we store that line with the chunk. With several approaches available, we need a fair comparison.

### Scene 7: Test both on the same questions

*Twenty questions, two indexes, found or missed*

To choose between two ways of splitting, we ask both the same questions and count how often each one brings back the right text. First, we collect about twenty questions that people really ask, because the test should match the agent's real work. Next, someone who knows the documents records the correct section for each question, so that nobody argues about the marking later. Then we build two indexes from the same documents, one for each way of splitting. Everything else stays the same, including the number of chunks each search returns, so any difference in the results comes from the splitting. Finally, we run every question through both indexes. A question counts as found when the returned chunks hold the text that answers it, with its heading, and otherwise it counts as missed. For the question about Lisbon, the HR team would look for the parental leave table and its heading in both results. The agent writes no answers during this test, because we are checking only the text it would work from. We finish with a score for each index and a list of the questions it missed.

### Scene 8: Read the score, then the misses

*The score picks a method, and the misses show what to fix*

The scores tell us which way of splitting found more, and the missed questions tell us what to repair. We need a test of our own because no chunk size or method is best for every set of documents. A gap of one or two questions in twenty is too small to trust, since different questions could reverse it. Suppose the fixed-size index finds the right section for twelve of the HR team's questions, and the index split by section finds it for seventeen. That gap of five is a good reason to split by section. The team then reads the three questions that the section index missed. All three answers sit in one very long section on eligibility, which covers so many rules that it matches no single question closely. The team can divide that section at its subheadings, repeat its title on each part, and run the same questions again. The score alone would not have pointed to that repair. Whoever owns the agent makes this choice, and repeats the test when the documents change. The score also leaves out how much irrelevant text came back with the right section.

### Scene 9: More overlap has a price

*More overlap finds a little more, and returns more irrelevant text*

Overlap protected a sentence from a bad cut, so more overlap seems safer. It also brings back more text that has nothing to do with the question. Chroma, a company that makes a database for this kind of search, measured both effects in its own test. The first measure was how much of the relevant text the search found. With no overlap, it found about seventy-six percent. When neighboring chunks shared half their text, it found about seventy-nine percent, which is a small gain. The second measure was how much of the returned text was relevant. With no overlap, that was about six and a half percent. When neighboring chunks shared half their text, it fell to just under five percent. The chunks with overlap were also a little longer, so overlap may not explain the whole difference. This is one company's test, and other documents may give other results. The share of relevant text probably fell because neighboring chunks repeat each other, so the search can return the same paragraph twice. The second copy takes a place that another passage could have filled, and we pay the model to read it again. So we start with a small overlap, enough to protect the sentences at each cut, and add more only when our own test shows that it finds more of the right text.

### Scene 10: What decides a good chunk

*Cut with care, then test on your own questions*

The search can return only the chunks we create, so the way we cut our documents limits what an agent can find. Small chunks match a question closely, large chunks keep more context, and a little overlap protects the sentences at each cut. Splitting by section keeps a table or a rule together with the heading that says what it covers. Since no method suits every set of documents, we compare two of them on questions our own people ask. Before you change any setting, read ten chunks from your own index. If you cannot tell what a chunk is about, the agent will probably struggle with it too. And once every chunk makes sense by itself, the search still has to find the right one among thousands.

### Outro: Key principles

- Only chunks come back: The search can return only the pieces we cut.
- Balance the size: Small chunks match closely, and large chunks keep more context.
- Keep headings attached: Splitting by section keeps a table with its heading.
- Test on real questions: Ask both indexes the same questions and count what each one finds.

Known: Benefits manual. Unknown: Any document set.

An agent can search only the chunks we cut from our documents. Small chunks match a question closely, and large chunks keep more of the context around it. Splitting by section keeps each table with its heading. To choose a method, we ask both indexes the same questions and count what each one finds. Our example was an HR benefits manual, and the same test works on contracts, product guides or policies. We can now choose how to cut documents by comparing real results.

---
