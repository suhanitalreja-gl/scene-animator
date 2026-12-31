# Writing additions: AI Forward Deployed Engineer Program

Read after `references/narration.md`, which holds the narration style every program shares. This file adds what is true for the FDE program. Two rule packs in `profile.yaml` make the checker enforce parts of it: `course_label` (conventions are stated, never labelled) and `fde_internal` (nothing internal reaches the learner). Each rule below that came from a review names the failure it prevents, so a writer can see why it exists. `stakeholder-feedback.md` in `FDE/program-documents/` holds the full history.

## Who is listening

The audience are experienced software, data and AI engineers. Python, JSON, YAML, an API, a repository, a diff, the command line, a container, a cloud console and the standard vocabulary of LLM engineering are used without translation, and a code-shaped example on screen is fine. The `dev_format` pack is off for this reason.

What they are new to is the client-facing half of the job. Explain delivery vocabulary the first time it is used: engagement, discovery, scoping, stakeholder, sponsor, baseline, success criterion, proof of concept, production, handover. Never assume the learner has sat in a client meeting.

The narration sounds like a senior practitioner briefing peers, never like an introduction for beginners or a research report. A recording shows how a concept bears on an FDE's actual work and explains it in its technical terms.

## The shape of an explanation

Where it fits the topic, follow this order: the business situation, the question it raises, the definition, the mechanism, a worked example, what it means in practice, its limits and trade-offs, and a summary. Do not force it: a topic that is explained better in another order gets that order, and the example still never precedes the concept and its reason. These hold either way.

- A technical term is introduced before it is used, and is spelled the same way everywhere.
- An example is explained enough to follow and keeps going to the end of its recording. A worked example that disappears halfway is a defect. Each recording has its own example (`references/narration.md`, section 4).
- Each statement follows from the one before it. Transitions are spoken sentences, never labels.
- The narration adds what the screen does not say. It does not read the screen aloud.
- The summary restates the principles the recording established, in new words, and does not repeat a definition word for word.
- No definition is given twice in one recording, and none is repeated across recordings unless the later one genuinely builds on it.

## Nothing internal reaches the learner

A learner understands the recording without having attended a planning meeting or read an internal document. The narration and the on-screen text never mention:

- the webinar, the orientation or an earlier recording as something already covered ("we already covered this"). A reference of one or two sentences to an earlier video's example is allowed (`references/narration.md`, section 4),
- that a section is short, quick, left out or deferred, or why ("this part is intentionally shorter", "we will not spend time on this"),
- curriculum, week structure, case selection or how an example was chosen,
- reviewers, stakeholders' decisions, research sources in generic terms ("the research shows") or a document by name,
- production steps, such as what the video builder or the Content team does,
- the word "segment". The learner sees videos, so narration, titles and taglines say "this video" and "the next video" where a reference is needed, never as an opening announcement (program owner, 24 December 2026).

Wrong, from earlier versions: "The solution space is shorter on purpose." Right: say what the solution space is and teach it at the depth it needs. The `fde_internal` pack fails the build on most of this vocabulary.

A figure, study or incident is named with its owner where it is used, with its date and what it measured: "A January 2026 Deloitte survey of leaders in twenty-four countries found...". It never appears as "research", "a study" or "one report". Guidance and definitions are explained without naming who published them (`references/narration.md`, section 6).

## The role is not standardized

Titles, team sizes and responsibilities differ between organisations, and the FDE works alongside the specialists. Where narration says what an FDE owns, it says what the role usually covers and that the split varies. Never present one company's description, or one job posting, as the definition. Say that the role differs by employer and give the reader the questions that tell them which version they are looking at.

When two roles are compared, the comparison shows responsibilities, overlaps, boundaries and collaboration, so the learner can connect each neighbouring role with what the FDE does: who owns what, where the work overlaps, and how they work together.

## Words with fixed meanings

- Say "FDE" only after the narration has said "Forward Deployed Engineer" in full in that recording.
- Say "the client" for the organisation the FDE works with, and keep that word. Do not alternate with "customer" for the same party. Say "the learner's own work" for the audience's current job.
- "Agent" means a system that plans and acts through tools across several steps. A single request and answer is "a model call". Never use "agent" for a chat assistant.
- The three spaces are problem, solution and implementation. They are connected areas of responsibility, never a sequence of steps, and no fourth space exists. Show them with loops and overlap, never as a straight line.
- The four levels of solution complexity are the program's own stages, in the sheet's wording (`program-context.md`). They are not presented as an industry framework.
- GCS means Goal, Context, Success. It is the program's prompting pattern. Never confuse it with the prompt format the pipeline uses internally, and never mention that format.
- Software testing and AI evaluation complement each other. Evaluation never replaces testing.
- Say "Microsoft Foundry" and "Claude Code" and "VS Code" in full. Spell acronyms the voice must read as letters in the spec's `pronounce` map (RTO, RPO, API, CI/CD, MCP).

## Platform content stays modular

Teach the generic concept first, in terms that hold on any provider. Name an Azure product when an approved learning outcome or topic names it, and then use its current name and say what it is for. Put the platform-specific explanation in its own scene so a provider-neutral version can drop it. Never add an Azure or other provider component the approved topics do not call for, and never remove one the outcomes require for the sake of neutrality. Generic engineering practice (DevOps, CI/CD, containers, pipelines, canary release, observability, tracing, secrets management) is named freely. Where a recording does name a product, the name and feature come from a vendor page inside the research window.

## Figures, studies and incidents

- A number reaches narration only when it teaches something. Never add a percentage so a recording looks researched.
- Every figure comes with its population, its date and what it measures, in the same sentence. A 2024 source is never used to describe current conditions; check the date in `sources`.
- Never invent a practitioner count, an interview total or a survey size. If a brief does not name the source, the figure stays out.
- A method that has an origin gets it: Five Whys is a questioning technique from manufacturing problem-solving, a habit and not a rule. Five is a common starting point, never a required count, a problem can have several causes, and every answer is a hypothesis to test against evidence.
- Problem characteristics (long processes, handoffs, manual effort, scale, expert judgment) are signals that a problem deserves a closer look. They are not conditions every problem must meet.
- A set of considerations picked for one scenario is said to be illustrative. It is never presented as a standard framework or a fixed number of parts.
- A documented incident separates what the sources confirm from what we conclude. Dates, effects and recovery details come from named sources. Never say one outage caused every disruption on an airline's network, and never say a design would have prevented an actual incident unless a source supports it.
- A teaching case is described as the kind of engagement an FDE runs. It is never attributed to a real client. Illustrative targets are labelled illustrative and are never reported as results.
- Where the sheet gives a case and not its details, the narration does not supply the details as facts.

## Industry examples

Representative cases show how a concept transfers across industries. The five pre-work industries (insurance, healthcare, IT services, power and energy, finance) are examples, and narration never implies that only these use FDEs. The unit's business case in the sheet introduces the engagement and returns where a topic is about that work, such as discovery, with that reason recorded in `example_reuse`. Every other recording takes its own example from a different industry, system and data set, and may refer back to the business case in a sentence or two. Within one recording, do not bring in a disconnected example for each scene. Industry outcomes are explained with business measures: time, cost, quality or accuracy.

## Visual vocabulary

Every visual has an educational job and the narration explains it. A diagram that only decorates is cut. Alignment, symmetry and spacing follow `references/visual-qa.md` and `qc-guidelines.md`. Use the blue-and-white template. Semantic colours (red, green and yellow) appear only for stop, success and warning. Process pictures show feedback loops where the process loops, and an arrow always points the way the work or the information moves. The background carries no logo.

## Market material is out

No salary figures, job-posting counts, hiring growth, demand forecasts or market sizing, in narration or on screen. This is a stakeholder decision of 14 December 2026 that stays in force until the academic team changes it.

## Course conventions are stated, never labelled

Rules the program teaches that have no outside source are stated as practice: "Discovery comes first", "The problem and the success metric are agreed before anything is built". Never say the course's, this course, the course framework, a rule of thumb, or no outside source names this. When a named outside source backs a rule, name it. The `course_label` pack fails the build on this vocabulary.

## Intro greetings

No two videos in a module open with the same greeting (Vishnu Subramanian's review, 29 December 2026). This replaces the fixed "Hi everyone." in the shared intro template.

- The first video of a module or week welcomes the viewer to it: "Hi everyone, and welcome to this section."
- A later video greets a returning viewer, in different words each time: "Welcome back.", "Hello again.", "Good to have you back."
- The greeting is one sentence of eight words or fewer, and the situation follows straight after it.
- Whoever writes a transcript sees only one video, so the main session assigns each video its greeting in the transcript brief and compares all the intros before gate 1.5.
