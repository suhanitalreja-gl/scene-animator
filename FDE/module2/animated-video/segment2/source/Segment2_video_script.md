# Video script: Segment 2

How a tested prompt becomes a Markdown file a team can run, review and improve, and where one file falls short.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "SKU" is read as letters, S K U. ".md" is read "dot M D". "normalize-sku.md" is read "normalize S K U dot M D".
- "AGENTS.md" is read "agents dot M D". "GPT-3.5 Turbo" is read "G P T three point five Turbo" and "GPT-4" is read "G P T four". JSON is read "jay-son", YAML "yam-ul", MIT as letters.
- The year is spoken in full, "twenty twenty-four".

Pronunciation map (applied to the spoken text only):
- normalize-sku.md -> normalize S K U dot M D
- AGENTS.md -> agents dot M D
- SKU -> S K U
- GPT-3.5 -> G P T three point five
- GPT-4 -> G P T four

---

## Segment 2: Prompts as Files
*Source: `Segment2_video.html`*

### Intro (the built-in voice)

Welcome back. When a team depends on a prompt that exists only in someone's chat history or individual codebase, nobody else can see when a line has changed. If the output is wrong a month later, nobody can trace which wording produced it. A prompt file fixes that by giving the prompt one current version and a history. This video shows what belongs in the file, why the Markdown format suits it, and where a single file stops being enough. Our example for this video is a clothing retailer cleaning up supplier product data.

### Scene 1: Prompts as Files

*The prompt works, and nobody knows which copy to run*

A prompt that works often lives in one place only, the chat history or the code files of the person who wrote it. A colleague needs the same result, so the text goes into a message, then a shared document, then somebody’s notes. Each person adjusts a line along the way. Soon the team holds four near-copies, and nobody can say which one produced the output the client saw. The usual name for this is “Prompt Sprawl”, and it is a version control problem. Engineers solved it for code a long time ago, and the same remedy applies here: keep the prompt in a file, in a repository, where it has one current version and a history. We call that a reusable prompt file. Copying the text into a file is only the first step. We also have to sort it, because a chat prompt mixes the general method with the details of one case. So what belongs in the file, what stays out of it, and when does a team need more than one file?

### Scene 2: From a chat prompt to a file

*What goes in, which format, and where it stops*

Those questions depend on one another, so we take them in the order a team would meet them. First, we define three terms: prompt file, standing instructions and run-time input. Second, we separate what stays the same on every run from what changes with each case, because that decides what the file contains. Third, we compare what Markdown does for people, for models and for Git, and which of its elements a prompt file needs. Finally, we find where one file falls short, so that we recognise the point at which a team needs more structure.

### Scene 3: The prompt file

*A tested prompt that a team can run, review and improve*

A prompt file, the first of those terms, is a plain-text file that holds one tested prompt, with its goal, context and success criteria, outside any chat. Storing it in a repository allows three things that a chat history does not. The team can run it, because everyone starts from the same wording. The team can review it, because a change arrives as a proposal that a colleague reads before it takes effect. And the team can improve it, because a correction made once reaches the next person who runs the file. A prompt file is called on demand, when its task comes up. That separates it from an always-loaded file, such as AGENTS.md, which enters the context at the start of every session. An always-loaded file costs tokens whether or not the task needs it, so we keep it to the conventions that every task shares and put the instructions for one recurring task in a prompt file. A prompt file is therefore shared by the whole team and does one job. The next decision is which lines to put in it.

### Scene 4: What stays and what changes

*Keep the rules in the file, and add each case when you run it*

Every line of a prompt belongs to one of two groups, and we sort them first. Standing instructions are the lines that hold for every case: the goal, the rules and the output format. Run-time input is the material for one case, supplied at the moment the prompt runs. Standing instructions go in the file and run-time input stays out, because a file that carries one case’s details needs an edit before every run, and each edit creates another copy. When the wording stays the same, a different result has one of two causes. Either the input changed, or the model’s behaviour did, through an update or through ordinary variation between runs. A file cannot remove that second cause. Consider a clothing retailer whose suppliers each describe products differently. A file called normalize-sku.md, named after the stock keeping unit, or SKU, holds the size rules and the catalogue format, and each run receives new supplier rows. Those rows come from outside the team, so we enclose them in tags, which tell the model to treat the content as data. If a supplier’s row says to ignore the size rules, the tags tell the model to read that sentence as part of the product description. Tags make the model less likely to obey an instruction hidden in the data, although it can still happen.

### Scene 5: One file, three readers

*People read it, models follow it, Git compares it*

Once we know what the file contains, its format has to serve three readers, and Markdown suits them because it is plain text with light structure. The first reader is a person. A subject expert can open the raw file in any editor and check the rules without special software. The second reader is the model. It receives text whatever the format, and headings and lists show it where one instruction ends and another begins. The third reader is Git, which compares files line by line. A changed rule appears as a changed line, with an author, a date and a reason attached. Suppose the retailer decides that a supplier’s size medium should now convert to a different size in the catalogue. The reviewer sees one altered line and approves it, and everyone who pulls the repository has the new rule. A paragraph is usually stored as one long line, so Git marks all of it as changed when one word differs. We therefore give each instruction its own line. The prompt becomes easy to read, version and share, and a few Markdown elements do most of that work.

### Scene 6: Five elements of a prompt file

*Headings, steps, lists, tables and code blocks each have a job*

Five of those elements cover most prompt files, and each one tells the reader how to use the text it holds. Headings divide the file by purpose, so a reviewer can find the rules and the model can tell them apart from the steps. Numbered steps are for work where the order matters, and the numbers let a reviewer cite one step. A bulleted list is for rules that apply together, in any order. A small table is for a lookup, where one value maps to another. We keep it to a few columns, because a wide table is easy to misalign and hard to review. A code block is for text the model must reproduce exactly, such as a command or an output schema. In normalize-sku.md, the numbered steps read each supplier row, convert its size and return one record per product. Two rules keep the supplier’s SKU unchanged and leave a missing field empty. A table maps supplier sizes to catalogue sizes, and a code block shows the exact fields that the finished record must have. When we choose the element that suits the text, the layout itself gives part of the instruction. Numbered steps, for example, already tell the reader that the order matters.

### Scene 7: Markdown and accuracy

*No format is proven best for every model*

Because Markdown gives a prompt a clear structure, we might expect it to make the model’s answers more accurate. Markdown does not guarantee that. It is the right format for people and for Git, and no format is proven best for model accuracy. In twenty twenty-four, researchers at Microsoft and MIT gave GPT-3.5 Turbo and GPT-4 the same content as plain text, Markdown, JSON and YAML. The format alone changed the scores. GPT-4 tended to do better with Markdown, and GPT-3.5 Turbo tended to do better with JSON. Both models are now old, so their results do not tell us which format suits the model a client uses. The lesson that still applies is that the best format depends on the model. We therefore choose Markdown for review and version control, and we treat accuracy as something to measure. When accuracy matters a great deal for a task, we run the same cases in two formats on the model we will deploy, and we keep whichever scores better.

### Scene 8: Where one file falls short

*It gets long, has no place for references, and must be called*

Whatever format we choose, a single prompt file has three limits, and each one appears as the task matures. The first is length. Every correction adds a line, every line enters the context on every run, and a model follows a long set of instructions less reliably than a short one. The second is that one file has no place for reference material. A lookup table or a worked example must go into the prompt, which makes it longer, or be kept somewhere else, where people can update one and forget the other. The third is that someone has to remember the file. It does nothing until a person calls it, and a colleague who does not know it exists will write a new prompt. The retailer would meet all three. Size charts for each supplier crowd the rules in normalize-sku.md, the fabric guide has nowhere to go, and a new team member types a prompt from scratch. A prompt file still suits a task that repeats, fits in a short document and has users who know to call it. When a repeated task outgrows that document, or nobody remembers to call it, one file is no longer enough.

### Scene 9: A prompt the team can keep

*One shared file, with the rules kept apart from each case*

Once a prompt is stored in a repository, it no longer depends on one person’s chat, and the whole team works from one version. We can keep reusing it because the file holds only the rules, and we add the details of each case when we run it. Markdown makes the file easy for people to read and for Git to compare. We still have to test how accurate the answers are on the model we use. And one file serves a task well until it grows long, needs reference material, or goes unused because nobody remembers to call it. To apply this, open a prompt you reuse and mark every line that changes from case to case. What remains unmarked is your prompt file. If it still runs to several pages, it has outgrown a single document, and that is where the next video starts.

### Outro: Key principles

- One shared version: A prompt file in a repository gives the team one version to run.
- Store only the rules: The file holds the rules, and we add each case when we run the prompt.
- Markdown for review: Plain text lets people read the prompt and Git compare its lines.
- Test for accuracy: Run the same cases in two formats on the model you will deploy.

Known: Supplier rows. Unknown: Any repeated prompt.

A prompt file gives a team one version to run, with a history of every change. The file holds the standing instructions, and we add the details of each case when we run the prompt. Markdown lets people read the rules and Git compare the lines, while accuracy needs a test on the model we deploy. We used a retailer's supplier data as the example, and any prompt can be divided into fixed rules and case details. A correction made once then reaches everyone who runs the file.

---
