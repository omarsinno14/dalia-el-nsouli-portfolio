---
name: Sourcing images from a DOCX by position
description: Lesson from building a portfolio site from a Word doc with 100+ embedded images — sequential-position inference for image-to-claim mapping is unreliable.
---

When a source DOCX has many embedded images and the task is to attribute them to specific factual claims (e.g. "this is the final logo", "this is a real campaign result"), do not infer the mapping by assuming images are laid out in the same sequential order as the narrative sections that reference them.

**Why:** In practice, inspiration/reference images (e.g. generic stock templates) were interleaved with the author's actual deliverables, in-progress drafts sat next to final versions, and some image blocks were self-directed practice/concept exercises using fictional data (fake names, fake KPIs) that must not be presented as real results. A naive sequential mapping produced multiple factual errors: wrong cover images, reference/inspiration images presented as original work, and fictional practice-exercise data framed as real campaign results.

**How to apply:** Extract the doc's raw text-and-image interleaved order to a reference file first. For any image used to support a factual claim, cross-check its actual visual content against the surrounding text in that reference file before using it — don't trust proximity or numeric sequence alone. If an exercise or mockup uses placeholder/fake data, keep it in the portfolio only if clearly reframed as a self-directed practice/concept piece, not as real results.
