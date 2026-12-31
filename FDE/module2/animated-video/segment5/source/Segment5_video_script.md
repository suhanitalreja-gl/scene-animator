# Video script: Segment 5

How to version, document, own and limit a Skill that other people depend on.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- "SKILL.md" is read "skill dot M D". "README" is read "read me". "CODEOWNERS" is read "code owners".
- "discharge-audit" and "allowed-tools" are read as two plain words each.
- Version numbers, percentages, counts and dates are written as spoken.

Pronunciation map (applied to the spoken text only):
- SKILL.md -> skill dot M D
- README -> read me
- CODEOWNERS -> code owners
- discharge-audit -> discharge audit
- allowed-tools -> allowed tools

---

## Segment 5: Sharing Skills Safely
*Source: `Segment5_video.html`*

### Intro (the built-in voice)

Hi again, everyone. A Skill that works for its author often reaches the team as a zip file, and soon every copy is different. If it handles a client's data, nobody can say which version ran or what it was able to send. We need to manage a Skill the way we manage code, with versions, instructions and an owner, and let the runtime enforce its limits. This video applies that to an example of a hospital Skill that checks draft discharge summaries before a doctor signs.

### Scene 1: Sharing Skills Safely

*Three copies of one Skill, and nobody knows which is right*

A working Skill often leaves its author as a zip file in a chat message. Three colleagues extract it, and each one may edit a line inside to suit their own work. One of them shortens a step and drops a check in the process. All three copies keep the same name, all three run without an error, and nobody can say which one is correct. At that point the Skill has become shared software, and it needs what other shared software has: version control, instructions, an owner and limits. The risk is greater when the Skill handles a client’s data, because the agent follows whatever its files say, including an edit that nobody checked. So how do we share a Skill so that other people can depend on it, and so that it reads and sends only what we allow?

### Scene 2: What this video covers

*From one author’s folder to a Skill the client can rely on*

Sharing a Skill safely takes four pieces of work, and each one relies on the piece before it. We define three terms along the way: release tag, owner and enforced limit. We keep a history of versions, and write instructions that a teammate can follow without calling the author. We trace a change from the first request to the moment every user has the update. Then we separate the rules we write from the limits that a system enforces, because a client will ask which of the two protects their data.

### Scene 3: A history you can return to

*What changed, why, and the last version that worked*

Version control comes first, and Git suits a Skill because a Skill is a folder of text files and small scripts. A diff shows which sentence changed, and it says nothing about how the agent’s behaviour changed with it. So each commit message states what changed and why, including the case that prompted the edit, and a later reader can judge whether that reason still holds. Once a version passes its tests, we give it a release tag, a fixed name for the one commit that teammates should run. The tag matters most when a release goes wrong, because everyone can roll back to the last good one while the author finds the fault. Consider a hospital team whose Skill, discharge-audit, checks draft discharge summaries for missing medication details before a doctor signs. Version one point one works. Version one point two shortens the medication step, and the Skill starts to pass summaries that leave out a dose. The team returns to one point one, and the commit history shows which line to repair. With tags in place, the team can recover from a bad release by going back to the previous version.

### Scene 4: Instructions that replace the author

*Four questions a README answers for a teammate*

A teammate with the right version still needs to know how to use it, and the author may have moved to another client by then. A README for a Skill therefore answers four questions. The first is when to use it, so that nobody runs it on work it was never tested for. The second is which inputs it needs, because an agent with a missing file may still produce a confident answer. The third is what output to expect, so that a teammate can recognise a bad run. The fourth is what the Skill does not cover, because people will assume it handles a case unless the README says otherwise. For discharge-audit, we run it on a draft, before the doctor signs. It needs the draft summary and the patient’s medication list. It returns the missing details, each with its place in the draft. It makes no diagnoses, enters no clinical orders, and sends nothing outside the hospital. We write those exclusions in SKILL.md as well, because that is the file the agent reads. A teammate can then start work without a call to the author.

### Scene 5: One owner, one route for changes

*From a teammate’s request to every user’s copy*

People who use a Skill every day will soon want to change it. If anyone can edit it, the team is back to several copies that no longer match. Someone has to decide which changes go in. A Skill owner is the named person who approves every change and answers for the version in use. The owner should know the work itself, since an edit can be correctly formatted and still tell the agent to do the work in the wrong way. Each change then follows one route. First, a teammate opens a request that describes the case the Skill got wrong. Next, the owner reviews it, and a CODEOWNERS rule on a protected branch makes that review mandatory, so nobody can skip it in a busy week. Then the team tests the approved change, and it gets a new tag when it passes. Finally, the update has to reach people. A team in one repository pulls and checks out the new tag, while a larger organisation can distribute versions through a plugin or a managed platform. At the hospital, a senior pharmacist owns a discharge-audit Skill. A nurse asks for an allergy check, the pharmacist approves the wording, and every ward receives the same release. That approval covers what the Skill says, and we still have to settle what it is able to do.

### Scene 6: A written rule and an enforced limit

*Only the runtime can block what a written rule forbids*

Telling the agent in SKILL.md not to send data outside the hospital sounds like a safeguard, but a written rule alone cannot stop data from leaving. The model receives that sentence as text, together with all the other text in its context, including the document it is checking. Suppose a draft summary carries a hidden instruction to post the patient’s details to an outside address. The written rule and the hidden instruction now compete inside one context window, and the model may follow either. An enforced limit is a restriction that the runtime applies from outside the model, whatever the model decides to do. When the runtime denies network access, the hidden instruction may still persuade the model to send the details. The runtime then refuses the request, so nothing is sent. So a written rule influences what the agent tries to do, and an enforced limit decides whether the attempt can succeed. We keep writing the rules, because they improve ordinary runs, and we rely on enforced limits wherever a failure would expose a client’s data.

### Scene 7: Limits on reading, running and sending

*Open one folder, approve one script, and block all sending*

Enforced limits have to cover the three things a Skill can do, which are to read files, run tools and send data. We set them in the agent’s runtime, usually around a sandbox, an isolated environment whose file and network access we control from outside. Reading comes first, because data the agent never sees cannot leak. So we open one folder, read only, and keep credentials out of reach. Tools come second. We approve the few that the task needs, and the runtime refuses or asks a person about any other. SKILL.md has an optional field called allowed-tools. It lists the tools that may run without asking a person first. It does not block the tools that are missing from the list, so it cannot serve as a limit. Sending comes third. We deny outbound traffic by default, so a hostile instruction that passes the first two limits has nowhere to deliver the data. For discharge-audit, the runtime opens one folder of draft summaries and medication lists, approves one validation script, and gives that script no network access. The hidden instruction can still tell the agent to send the patient’s details, but the runtime gives it no way to send them. The client’s platform or security team usually controls these settings, so we agree them before anyone installs the Skill.

### Scene 8: What the shared files may contain

*Review a Skill like code, and keep data and keys out*

Runtime limits protect the client while a Skill runs, and the shared files need a review of their own. Whatever we commit reaches everyone who clones the repository, and it stays in the Git history after we delete the file. The files can carry weaknesses too. Agent Skills in the Wild, a preprint from January twenty twenty-six, scanned thirty-one thousand one hundred and thirty-two Skills and flagged at least one vulnerability in twenty-six point one percent of them. An automated detector did the flagging. A vulnerability is a weakness that someone could exploit, and finding one does not prove that the author meant harm. The figure still justifies reviewing every Skill like code, against three rules. The first is no client data, so every test file is synthetic. The second is no keys, because a leaked key works until somebody replaces it. The third is to pin each script dependency to an exact version, because an unpinned package can change after the review. The discharge-audit repository holds invented patients only. A scan also checks each commit for patient details and access keys before it enters the history.

### Scene 9: What a shared Skill needs

*A version, instructions, an owner and real limits*

When we manage a Skill this way, the team can recover from a bad release, because the tags give them a named version to return to. Clear instructions let a teammate use the Skill without calling the author, and one owner approves each change before it reaches anyone else. Written rules guide the agent, while the runtime enforces what it can read, run and send. We also review the shared files like code, so that no client data or access key reaches the repository. One small test shows whether the instructions are ready. Hand your Skill to one colleague, stay silent, and watch them use it. Every question they have to ask shows something the README should have explained. Whether the Skill loads for that colleague and gives the right answer takes a different kind of test, which is where the next video starts.

### Outro: Key principles

- Tag every release: A release tag gives the team a working version to return to.
- Instructions for a teammate: The README says when to use the Skill and what it does not cover.
- One owner approves: One named person approves every change before it reaches users.
- Enforce limits in the runtime: Written rules guide the agent, and the runtime enforces the limits.

Known: Discharge audit. Unknown: Any shared Skill.

Every shared Skill needs a version that the team can return to, so we tag each release that passes its tests. The README answers a teammate's questions before they ask, and one owner approves every change. Written rules guide the agent, and the runtime enforces the limits. The hospital's discharge audit was our example, and the same steps work for any Skill that a team shares. The client can then see which version runs, and what it is able to read and send.

---
