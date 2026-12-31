# Video script: Segment 5

Gives the tests that match a question to documents in the prompt, RAG or web search.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "RAG" is read as the word "rag". "NoLiMa" is read "no LEE mah".
- Numbers, prices and dates are read in words, "one hundred and fifty-five dollars", "December twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- RAG -> rag
- NoLiMa -> no LEE mah

---

## Segment 5: Prompt, RAG or Web
*Source: `Segment5_video.html`*

### Intro (the speaker, on camera)

Hi everyone. A model can be given a few passages when it needed the whole contract, or a thousand pages when it needed one paragraph. Either way the reply reads well, and the error reaches whoever acts on it. This video compares three ways to put facts in front of a model: documents in the prompt, RAG and web search. We take three questions from a retailer's legal operations team and use size, rate of change and cost to decide where each one goes.

### Scene 1: Prompt, RAG or Web

*Two teams chose a tool before looking at the question*

A team with questions about two short contracts builds a complete search pipeline for them. The pipeline cuts each contract into passages and gives the model only a few, so the model never reads either contract whole. A second team pastes a thousand pages into one prompt and trusts the reply, although nobody has tested whether the model used all of those pages. Both teams made the same mistake. They chose a tool before they looked at the question and at the documents it depends on. What they were choosing is how the facts reach the model, and there are three common approaches: documents in the prompt, retrieval-augmented generation, known as RAG, and web search. Each approach suits some questions and fails on others. So how do we tell, before we build anything, which one a question needs?

### Scene 2: What this video covers

*A few tests that match a question to an approach*

A few tests are enough to make that choice, and we will take them one at a time. First, we define the three approaches: documents in the prompt, RAG and web search. Second, we test whether the documents fit into one prompt, and whether the model still reads them reliably. Third, we ask how often the documents change, because an approach that works from an old copy gives an old answer. Fourth, we compare what the approaches cost when the same documents receive a thousand questions a month. Then we apply the tests to three questions from one team.

### Scene 3: Three routes to the model

*Each approach selects the text in a different way*

A model can answer reliably from a document only when it can read the text of that document, and there are three ways to supply that text. The first is documents in the prompt. We place the whole text of every document in the prompt, together with the question. The model has everything, and we pay for all of that text each time we ask. The second is RAG, where a search over our own documents picks out a few passages, and only those passages go into the prompt. Each question costs less, but the answer now depends on the search finding the right passage. The third is web search. While it works on the answer, the model calls a search tool and reads public pages that the tool finds. It can then use facts published after its training ended, but we no longer control who wrote the text. So the three approaches differ in who selects what the model reads. We select it, a search over our own documents selects it, or a web search does. That difference decides which questions each approach can handle.

### Scene 4: When the prompt is enough

*Short documents that have to be read whole*

Documents in the prompt are enough when the set is small and the answer depends on reading all of it. Some questions, such as a comparison of two contracts, ask the model to connect statements that sit far apart. A search can fail on those questions. It picks passages that match the words or the meaning of the question, and a sentence that changes how another sentence should be read may match neither. When the whole text is in the prompt, the model can read both sentences. Consider a legal operations team at a retailer. The team wants to compare the break clauses, the terms that let a tenant leave early, in two store leases of fifteen pages each. A definition near the start of a lease can change what its break clause means, so both leases have to be read whole. Together they come to about eighteen thousand tokens, the units of text a model reads. That is short enough, so both go into the prompt, and the team builds no search pipeline. The approach works because the documents are short, so we need to know how long is too long.

### Scene 5: Fitting is not enough

*A model can accept a text and still miss what it says*

The obvious answer is that a document is too long when it does not fit. Every model has a context window, the largest amount of text it can take in at one time, so a document inside that limit looks safe. But fitting proves only that the model accepts the text. The model can still miss a fact that the text contains. A study called NoLiMa, published in twenty twenty-five, measured this. The researchers hid one fact in a long text, then asked about it in words that did not appear in the fact. They tested thirteen models, and each was advertised as accepting at least one hundred and twenty-eight thousand tokens. The researchers then used texts only a quarter of that length. Even there, eleven of the thirteen models scored less than half of what they had scored on short texts. Those models are older than the ones on sale now, and results differ from one model to another. So this study does not give us a safe length for every model. To learn how much our own model reads reliably, we test it at the length we plan to use, with questions whose answers we already know.

### Scene 6: When the set is too large

*RAG searches everything and sends the model a few passages*

Some document sets are larger than any context window, so their whole text cannot go into one prompt. The leading models accept about one million tokens, and one department’s files can exceed that. RAG copes with the size because it divides the work. The search covers the whole collection, and the model reads only the passages that the search returns. The collection can keep growing while the prompt stays about the same length. This suits a question whose answer sits in one place, because one good passage is enough to answer it. Suppose the same legal operations team needs the notice period for one store, and the lease for that store is one of nine hundred. Nine hundred leases are thirteen and a half thousand pages, or about eight million tokens, which is eight times what the model can accept. RAG finds the few passages about that store’s notice period and sends only those. But if a question needs every lease read and compared, a few passages cannot answer it. RAG is therefore the choice when the set is large and the answer sits in a small part of it.

### Scene 7: How often the facts change

*The approach has to keep up with the documents*

Documents also change, and an answer taken from an old copy reads as well as a correct one. Documents that rarely change can stay in the prompt. The company that provides the model can store text it has already processed and charge less to read it again. This is called prompt caching. When the text changes, we lose that saving and pay the full price again. Our own documents that change often suit RAG. When one document changes, we update the index, the searchable copy of our passages, and the next question uses the new text. Until someone runs that update, the search still returns the old text. Facts that other people publish and change, such as prices or regulations, suit web search, because we hold no copy of our own to update. The retailer’s nine hundred leases change every month, so the team updates the index with each signed amendment. A city can change its rules for shop fronts without telling the team, so a question about whether those rules changed this month goes to web search. So for every document, we ask who changes it and how soon the model will see the change.

### Scene 8: What each question costs

*One set of documents, a thousand questions a month*

Size and rate of change can leave us with two approaches that would both work, and then the number of questions matters. With documents in the prompt, we pay for the model to read every page for every question. With RAG, we pay for it to read a few passages. We can calculate the difference for one mid-priced model, from prices published in December twenty twenty-six. Other models give other totals. Take a set of five hundred thousand tokens, which fits in this model's window, and one thousand questions a month. Sending the whole set every time costs about one thousand dollars a month. With prompt caching, it costs about one hundred and fifty-five dollars. That figure assumes that the documents do not change. The stored copy also lasts only a short time, so we assume that about twenty questions arrive before each copy expires. With RAG, the same thousand questions cost about twenty dollars a month. These figures cover only what the providers charge. They leave out the time people spend building and maintaining the RAG pipeline, and they do not show which approach answers better. A technical lead therefore compares the monthly saving with the cost of that work. At ten questions a month, sending the whole set costs about ten dollars, so a pipeline would very probably cost more than it saves.

### Scene 9: Three questions, three approaches

*The same tests, asked in the same order*

The tests work best in a fixed order. First, we ask where the answer lives. If the answer is public and keeps changing, it needs web search. If it is in our own private documents, a web search cannot find it. Second, for our own documents, we ask whether they fit and whether the model reads them reliably. Short documents that have to be read whole go in the prompt. Third, we ask how often they change and how many questions we expect. A large set, frequent changes and many questions all favor RAG. The legal operations team can now place its three questions. The two leases it wants to compare are short and must be read whole, so they go in the prompt. One store’s notice period, among nine hundred leases that change every month, goes to RAG. A possible change to the city’s shop-front rules goes to web search. Some questions need two approaches. To learn which stores a new city rule affects, an agent first finds the rule on the web, then searches the leases for stores in that city. We choose for each question, so one team can use all three approaches.

### Scene 10: What decides the approach

*The question comes first and the tool follows*

The question and its documents decide the approach, so we look at both before we choose a tool. Short documents that have to be read whole go in the prompt. The context window tells us only the most we can send, so we test how much text our model reads reliably. A large set of our own documents, or one that changes often, goes to RAG, and RAG also costs less when there are many questions. Facts that are public and keep changing need web search. Before choosing the tool, write down where the answer lives: which documents hold it, who changes them, and how often. That one line usually settles the choice. And when the answer lives on the public web, anyone may have written the page the model reads, so the search needs limits before it starts.

### Outro: Key principles

- Find where the answer lives: Write down which documents hold the answer before choosing a tool.
- Short documents: When they must be read whole, put them in the prompt after a test.
- Large or changing sets: RAG searches an updated index and sends the model a few passages.
- Public and current: Web search finds public facts that other people keep changing.

Known: The store leases. Unknown: Any set of documents.

Every choice of approach starts with where the answer lives, so we write that down before choosing a tool. Short documents that must be read whole go in the prompt, once we have tested that the model reads them reliably. A large set, or one that changes often, goes to RAG, and public facts that keep changing go to web search. We used these tests on a retailer's store leases, and they apply to any documents. The choice is then made before anyone builds a pipeline.

---
