# Video script: Segment 2

Why private documents must reach the model at question time, and the path one question follows to a passage and a cited answer.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "RAG" is read as the word "rag". "K4" is read "K four".
- Section numbers are read "four point two" and "six point one". Years are read "twenty twenty-four". Percentages are in words.

Pronunciation map (applied to the spoken text only):
- RAG -> rag
- K4 -> K four

---

## Segment 2: Answers From Your Documents
*Source: `Segment2_video.html`*

### Intro (the speaker, on camera)

Hi everyone. A support agent that has never seen your warranty terms will still answer a question about them. It describes what is usual in the industry, and a customer may receive a promise that the company never made. Retrieval-augmented generation, or RAG, gives the agent your own documents when someone asks a question. In this video, we follow one question about a dishwasher warranty to its cited answer. Then we ask a question that the documents do not cover.

### Scene 1: Answers From Your Documents

*A typical answer to a question about your own terms*

When someone asks an agent about their company's own terms, the agent often replies with terms that are typical for the industry. The reply reads well, and nothing in it says that the agent has never seen the company's documents. A person who trusts it may promise a customer something that the contract does not contain. The cause is how a model gets its knowledge. It learned from text collected before a fixed date, and your private contracts, policies and manuals were never part of that text. So the documents have to reach the model at the moment someone asks a question. The usual method is retrieval-augmented generation, or RAG, and its purpose is a grounded answer, one that rests on your documents. That leaves us with a practical question. How does the right piece of your documents reach the model, and how far can we trust the answer that comes back?

### Scene 2: What this video covers

*Four steps from a private question to an answer you can check*

We answer that question in four steps, and each step depends on the one before it. First, we define three terms: grounded answer, RAG and passage. Second, we explain what the model never saw in training, and why your own documents have to supply it. Third, we follow one question to its passage, from the work done before anyone asks to the answer that cites a section. Fourth, we handle the questions that your documents miss, because the agent can still produce a reply and someone may act on it. That last step also shows how far a grounded answer deserves our trust.

### Scene 3: RAG and the grounded answer

*Look up the text first, then write the answer from it*

A grounded answer is one in which every factual claim rests on text that the agent received along with the question. The answer also names that text, so a reader can open it and check the claim. Retrieval-augmented generation, or RAG, is the method that produces such an answer. Retrieval means that the agent first searches your documents for text that is relevant to the question. Augmented means that the agent adds this text to the prompt. Generation means that the model then writes its answer from the prompt. A passage is the piece of text that the search returns, usually a paragraph or a short section. Consider a support team at an appliance maker. The door seal on a customer's K4 dishwasher has failed after eighteen months, and the team asks its agent whether the warranty covers it. The passage is section four point two of the company's warranty terms, which covers K4 door seals for twenty-four months. The grounded answer is yes, and it cites section four point two. So the facts in a grounded answer come from your documents, because the model's own knowledge cannot supply them.

### Scene 4: Why your own documents

*Training stops at a fixed date; your documents stay current*

A model's own knowledge comes from training, and the text used for training stops at a fixed date. This leaves two gaps. The model has not read anything written after that date, and it has never read the documents that your company keeps private. A newer model narrows the first gap, but it has not read your private documents either. A store of your own documents sits outside the model, so your team can change it on any day without retraining the model. The study that introduced RAG, in twenty twenty, tested this with Wikipedia. The researchers gave a model a copy from twenty sixteen and asked it to name world leaders. Then they replaced it with a copy from twenty eighteen, without retraining the model. The model named the newer leaders about as accurately as it had named the earlier ones, so changing the documents was enough to update its answers. That was one small model, so it does not predict how accurate your own agent will be. For the K4 question, a model with no documents replies that warranties usually last twelve months. That may be typical, and it is wrong for this door seal. The documents have to supply the private facts, so we prepare them before the first question arrives.

### Scene 5: Before anyone asks

*Cut each document, tag every passage, then index them all*

Preparing the documents takes three steps, and ordinary code can do all of them before anyone asks a question. First, the code cuts each document into passages, because a search that returned a whole manual would bury the one rule we need. Next, it gives every passage a source tag that records the document, the section and the date. Without the tag, the agent could find the right rule and still be unable to tell the reader where it came from. The tag can also record who may read the passage, so that the search leaves out anything the person asking is not allowed to see. Finally, the code puts every passage into an index, which is a store organized for searching. In our example, the code cuts up the K4 warranty terms. One passage holds the rule on door seals, and its tag names section four point two. The index holds a copy of the text. When a document changes, we have to repeat these steps for it, or the agent will keep answering from the old version. Once the index is ready, the agent can take its first question.

### Scene 6: When the question arrives

*The search chooses what the model reads*

When a question arrives, the agent uses it to search the index. The search compares the question with the stored passages and returns the few that match it best. We keep the number small, because unrelated passages give the model more text to misread. The question and those passages then enter the model together, in one prompt, and the model writes its answer from them. So the search decides what the model reads. When the search misses the right passage, even a very capable model cannot answer from it. When an answer is wrong, we look first at what the search returned. The team therefore needs to see what the search did. A ready-made search service from a vendor is quicker to set up, and a search the team builds itself is easier to inspect at each step. For the K4 question, the search returns two passages. One is section four point two, on door seals. The other is section six point one, which says that a claim needs proof of purchase. Both go into the prompt with the question. The model now has the right passage, and the prompt still has to say how to use it.

### Scene 7: What the model receives

*The rule, the passages and the question in one prompt*

The prompt begins with a rule for using the passages, because a model that receives them can still add things it remembers from training. The rule gives three instructions. The first is to answer only from the passages, so that every fact comes from text we can open. The second is to cite a section for every claim, so that the reader knows which text to open. The third is to say "not in the documents" when the passages do not settle the question, so that the model has an acceptable reply other than a guess. The passages follow the rule, and each one keeps its section number, because the model needs that number in order to cite it. Then comes the question. For the K4, section four point two covers door seals for twenty-four months from purchase, and this seal failed after eighteen. So the model answers yes and cites section four point two. The support team can read that section before it replies to the customer. The instruction to say "not in the documents" played no part here, because the documents held the answer. It matters when the documents do not hold one.

### Scene 8: When the documents have no answer

*The search still returns something, so the agent must judge it*

Some questions have no answer in your documents, and a standard search does not tell us so. It returns the passages closest to the question, even when none of them is relevant. The agent can then do one of two things. It can stretch a weak passage into an answer, or it can say that the documents do not cover the question. We want the second response, because the person asking then knows to look elsewhere. The prompt has to ask for that response, and we have to test that the agent gives it, because a model does not always follow an instruction. Suppose the support team now asks whether the K4 warranty covers damage during a house move. No document mentions it, so the search returns the sections on door seals and proof of purchase. One agent takes the twenty-four months of cover for door seals and promises to repair the damage. Another replies that the documents do not say whether the warranty covers damage during a move, and it passes the question to a manager. The first agent can even cite section four point two. The section is real, and it says nothing about moving house.

### Scene 9: Grounded answers can still be wrong

*Legal research tools that use RAG, tested in 2024*

An answer can cite a real passage and still be wrong, so a grounded answer gives us something to check and leaves the checking to us. In twenty twenty-four, researchers at Stanford tested commercial legal research tools that use RAG. Vendors had marketed such tools as free of hallucinations, which are statements that are false or that the cited source does not support. The tools still hallucinated on more than seventeen percent of the questions. Two causes stood out. Some searches returned laws that looked similar to the right one and dealt with a different matter. In other cases, the question itself contained a false assumption, and the tool accepted it. The figure describes those products as they were in twenty twenty-four, on legal questions, so it does not tell us how often your own agent will be wrong. It does show that searching real documents does not remove the risk of an invented answer. So when a mistake would be expensive, a person opens the cited passage before anyone acts on the answer.

### Scene 10: What we established

*Supply the facts, and let the agent say what is missing*

A model never saw your private documents in training, so we have to supply those facts when someone asks a question. We prepare for that by cutting the documents into passages, tagging each one and putting them all in an index. When a question arrives, the search picks a few passages, and they enter the prompt with the question and a rule for using them. That rule lets the agent say that the documents do not cover something, and a person still opens the cited passage when a mistake would be expensive. Before you rely on such an agent, ask it one question that your documents cannot answer, and see whether it says so. The passages it can return depend on how the documents were cut up, so that is the next decision to make.

### Outro: Key principles

- Supply private facts: The model never saw your documents, so the prompt has to include them.
- Index before anyone asks: Cut each document into passages and tag every one with its section.
- Write the rule: Tell the model to answer from the passages and cite the section.
- Allow "not in the documents": The agent should say when the documents do not answer the question.

Known: Dishwasher warranty. Unknown: Any set of documents.

A model never saw your private documents in training, so the prompt has to include the passages it needs. We cut and tag those passages before anyone asks a question, and we tell the model to cite the section behind every claim. When the documents have no answer, the agent should say so. We followed these steps for one dishwasher warranty, and they work the same way for contracts, policies and manuals. The reader can now open the cited section and check the answer.

---
