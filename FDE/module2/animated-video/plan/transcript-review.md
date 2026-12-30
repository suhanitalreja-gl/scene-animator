# Transcript review: Context and Process Mapping

Status: videos 1, 2 and 3 approved and locked on 30 December 2026 (video 1, scene 6: "steps being executed" corrected to "steps succeeding"). Videos 4 to 8 are waiting for approval.

## The eight transcripts

| Video | Title | Scenes | Words | Narration, min | Whole video, min (early estimate) | Checker errors |
|---|---|---|---|---|---|---|
| 1 | [Beyond a Single Prompt](../segment1/source/Segment1_video_script.md) ([sources](../segment1/source/Segment1_video_provenance.md)) | 10 | 1,769 | 11.8 | 16.2 | 0 |
| 2 | [Prompts as Files](../segment2/source/Segment2_video_script.md) ([sources](../segment2/source/Segment2_video_provenance.md)) | 9 | 1,587 | 10.6 | 14.8 | 0 |
| 3 | [Inside a Skill](../segment3/source/Segment3_video_script.md) ([sources](../segment3/source/Segment3_video_provenance.md)) | 10 | 1,784 | 11.9 | 16.4 | 0 |
| 4 | [Writing Down Know-How](../segment4/source/Segment4_video_script.md) ([sources](../segment4/source/Segment4_video_provenance.md)) | 11 | 1,800 | 12.0 | 16.8 | 0 |
| 5 | [Sharing Skills Safely](../segment5/source/Segment5_video_script.md) ([sources](../segment5/source/Segment5_video_provenance.md)) | 9 | 1,565 | 10.4 | 14.5 | 0 |
| 6 | [Ten Cases, One Skill](../segment6/source/Segment6_video_script.md) ([sources](../segment6/source/Segment6_video_provenance.md)) | 10 | 1,779 | 11.9 | 16.3 | 0 |
| 7 | [Work That Fits Skills](../segment7/source/Segment7_video_script.md) ([sources](../segment7/source/Segment7_video_provenance.md)) | 10 | 1,639 | 10.9 | 15.1 | 0 |
| 8 | [Measure Before You Build](../segment8/source/Segment8_video_script.md) ([sources](../segment8/source/Segment8_video_provenance.md)) | 12 | 1,750 | 11.7 | 16.2 | 0 |
| Total | | 81 | 13,673 | 91.2 | 126.4 | 0 |

Narration is counted at 150 words a minute. The 12-minute limit is checked against the narration of the scenes. The whole-video estimate adds the intro, the outro and pauses, and will change once the voice exists.

## Review rounds

Nineteen rounds, each by a fresh reviewer reading all eight transcripts, intros and outros against the two writing guides.

- Rounds 1 to 12 found 6, 1, 9, 5, 3, 3, 3, 7, 3, 2, 1 and 0 flaws. All 43 are fixed.
- The program owner then reported sentences too concise to understand. Two readers checked every line as first-time listeners and flagged 198, and all were rewritten in plainer words.
- Rounds 13 to 19 checked the new wording, with clarity on one hearing added to the review. They found 9, 4, 7, 7, 4, 2 and 0 flaws. All 33 are fixed, and no word had changed when they were sent to Drive.
- 30 December 2026: Vishnu Subramanian's Drive edits to all eight videos were brought in, then errors and typos were fixed and video 3 was cut to fit 12 minutes. Every video now has its own greeting. These words have not had a review round.

## Corrections to the research briefs

The papers were checked directly, and the narration and the plan follow the papers. The brief files still hold the original statements.

| Where | The brief says | The paper says |
|---|---|---|
| Video 3, scene 8 | Claude brief: refining descriptions raised the loading rate from 44% to 72% | Rewriting whole Skills for each task raised it (arXiv 2604.04323, section 4.2) |
| Video 4, scene 8 | Gemini brief: models corrected 0% to 23.3% of their own errors | They flagged 0% to 76.7% of the wrong claims planted in their reasoning (arXiv 2606.05976, Table 2) |

## Open points

- Video 4 has exactly 12 minutes of narration, which is the limit, so any addition needs a cut. Its intro is 126 words against a target of 65 to 88.
- Video 4, scene 4: the Chroma study (eighteen models, July 2025) could not be opened at its source. The Claude and Gemini briefs agree on it.
- Other points that rest on one brief are marked in each provenance file.
- Figures to check again before release, because they can change: the price of Claude Sonnet 5.6 (video 7), the SkillsBench averages (video 6), the vulnerability figures (video 5), the loading limits and rates (video 3), the self-correction range (video 4).
- All client examples are invented for teaching and introduced as illustrations.
- Warnings left in the checker are advisory: scene openers without a connector, "because" in mid-sentence, no motif, digits in model names.

## Changes from the approved plan

- Video 3, scene 8 and video 4, scene 8: figures and labels corrected, as above.
- Video 4 scene 6, video 6 scenes 4 and 8, video 7 scene 5 and video 8 scene 12: titles reworded so that they make sense alone. Many taglines changed for the same reason.
- Video 7, scene 1: "a long list" of processes replaces the invented number twelve.
- Video 2, scene 6: the sample file has fourteen lines, planned as twelve.
- Video 5: distribution through a platform is taught in scene 5.

## Text shown on screen that the scripts leave out

Video 2, scene 6, `normalize-sku.md`:

````markdown
# Normalize supplier rows
## Steps
1. Read each row in supplier_rows.
2. Convert the size with the table.
3. Return one record per product.
## Rules
- Keep the supplier’s SKU unchanged.
- Leave a missing field empty.
| Supplier size | Catalogue size |
| --- | --- |
| Medium | M |
```json
{"sku": "", "size": "", "fabric": ""}
```
````

Video 3, scene 4, `SKILL.md`:

```markdown
---
name: covenant-check
description: Checks a borrower’s quarterly certificate
  against the debt limit in the loan agreement. Use when
  a certificate arrives or a covenant review is due.
---
1. Read debt and earnings from the certificate.
2. Adjust earnings using references/definitions.md.
3. Run scripts/debt_ratio.py on the adjusted figures.
4. Compare the ratio with the limit in the loan agreement.
5. Fill in assets/memo-template.md.
6. Hand the memo to a credit analyst for review.
```

Video 5, scene 4, `README.md`:

```markdown
# discharge-audit
## When to use
On a draft discharge summary, before the doctor signs.
## Inputs needed
The draft summary and the patient’s medication list.
## Output to expect
A list of missing details, each with its place in the draft.
## Not covered
No diagnoses and no clinical orders.
Nothing is sent outside the hospital.
```

Video 8, scene 9 shows the problem statement that the narration reads out.
