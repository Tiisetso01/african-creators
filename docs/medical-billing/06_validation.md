# Medical Billing Automation — Validation Strategy

## The Honest Starting Point

Do not build anything yet. The accounting sector comes first.

Medical billing has real pain but higher barriers — regulation, data sensitivity, domain complexity. The right move is to validate it properly before committing any build time to it.

Validation here means: find 3 billing people willing to show you their day. Not pitch them. Watch them work.

---

## What We Need to Validate

| Question | Why It Matters |
|----------|---------------|
| Which rejection type costs them the most money? | Tells us where to start building |
| Do they track rejections at all? | If they don't track it, they don't know what they're losing |
| How much time does reconciliation actually take? | Size of the time-saving opportunity |
| Would they pay a % of recovered revenue? | Tests the performance pricing model |
| Who makes the buying decision? | Doctor or practice manager — determines who to sell to |
| Are they on GoodX, Elixir, or Healthbridge? | Determines which integration to build first |
| How many medical aids do they deal with daily? | Scopes the reconciliation problem |
| Has their billing person left recently? | Creates urgency around institutional knowledge |

---

## How to Find People to Talk To

**LinkedIn:**
Search: `"medical billing" "South Africa"` or `"practice manager" "GP" "South Africa"`
Look for: Practice managers, billing administrators, medical billing consultants

**Facebook Groups:**
- "South African Medical Receptionists and Practice Managers" — active community, honest conversations
- "SA Medical Billing Practitioners" — if it exists, check

**Directly:**
Walk into any private GP practice. Ask to speak to the practice manager. Say:
> "I'm researching how medical billing works in SA — specifically around rejection follow-up and reconciliation. Would you be willing to give me 20 minutes?"

Most will say yes. Practices are not suspicious of curiosity. They are suspicious of sales pitches.

**Medical billing bureaus:**
Companies that do outsourced billing for practices. They have the highest concentration of pain because they deal with hundreds of practices simultaneously. Names to look for: Healthman, MedBill, Medbillpro, PBX Medical Billing.

---

## Who to Approach First

**Target: Small-to-medium private GP practices**
- 1–3 doctors
- 1–2 billing people
- 30–60 patients a day
- Dealing with 5–10 different medical aids

**Why this size:**
- Small enough that the billing person is doing everything manually
- Large enough that the rejection volume is significant
- The doctor is also the owner — one decision maker, fast yes or no
- No procurement process, no committee

**Not yet:**
- Hospital groups — too large, too institutional, too slow
- Single-person practices — too small, not enough volume to justify the cost
- Specialists — more complex coding, more pre-auth requirements, better to learn GPs first

---

## The 3-Conversation Test

Before writing a line of code or building anything, have 3 conversations with billing people.

In each conversation, ask:

1. "Walk me through what you did yesterday — from first patient to end of day."
2. "Which part of that do you dread the most?"
3. "If you could remove one thing from your day, what would it be?"
4. "How do you currently track rejected claims?"
5. "Roughly what percentage of your submitted claims get rejected?"
6. "What happens to the ones you don't have time to follow up?"
7. "If someone could recover those rejected claims for you and take 20% of what they recover — would that be interesting?"

Listen for:
- Do they mention document chasing? (same as accounting)
- Do they mention reconciliation taking a full day?
- Do they know their rejection rate off the top of their head? (If yes, they care about it. If no, they're not tracking it.)
- Does the doctor have any visibility at all? (Usually no.)

If 2 out of 3 mention the same pain unprompted — that is where to start building.

---

## The Minimum Viable Product (If Validated)

Do not build a platform. Build one thing that solves one problem.

**Start with: Rejection Follow-Up as a Service**

Manually, using the practice's existing software access:
- Review their rejections weekly
- Identify which ones can be fixed and resubmitted
- Correct and resubmit on their behalf
- Charge 20% of whatever is recovered

No product. No code. Just the service. This proves:
- Practices will pay for it
- The recovery rate justifies the model
- You learn the domain deeply before building anything

Do this for 2–3 practices for 3 months. Then decide what to automate.

---

## Competitive Landscape

**Updated 2026-08 — see `08_verification_2026-08.md` for full sourcing.** The original table understated how much is already happening in this space. Corrected picture:

| Competitor | What They Do | Gap |
|-----------|-------------|-----|
| **GoodX** | Practice management software with billing | Does not automate rejection follow-up or patient collections |
| **Elixir-Live** | Similar to GoodX | Same gap |
| **Healthbridge** | EDI submission, analytics, **and (as of July 2026) an agentic-AI + WhatsApp feature ("Practice Agent")** that autonomously messages patients about missed chronic care (doctor sign-off required) | Practice Agent is scoped to *clinical* care-gap outreach today, not billing/collections — but Healthbridge already has the exact tech stack (agentic AI + WhatsApp + doctor ratification) live in production. **This is the strongest signal that an incumbent could extend into gap-billing collections faster than a new entrant.** |
| **~20 manual billing bureaus** (Claim Recon, EBMAA, MBS, iMedicalBilling, Medipractice, ClaimCare, SIMS, Kredcor, and others) | Full-service billing outsourcing, including explicit "claims rejection follow-up and resubmission" services (Claim Recon) | Entirely human-staffed, no AI, no WhatsApp, no cross-portal reconciliation tooling found anywhere in this category. Priced 4–9% of turnover/collections or flat monthly fees. Beatable on technology, not on existence of the service. |
| **HealthOrbit.ai** | UK/UAE-based AI vendor already marketing into SA — ambient scribe, AI medical coding, and a "Claim Scrubber" that pre-validates claims before submission | Directly overlaps the claims-rejection-*prevention* slice of this idea. At least one named SA customer found; presence looks early/thin, not established. No pre-auth, no WhatsApp collections, no reconciliation found. |
| **MediKredit / SwitchOn** | Claims switching and EDI | Infrastructure layer, not automation layer — no AI/automation announcements found from either as of 2026 |

**The gap:** No single competitor combines all four workflows (rejection follow-up, pre-auth prep, WhatsApp gap-billing collections, multi-portal reconciliation) as an automation layer on top of GoodX/Elixir/Healthbridge — that specific bundle still looks like real white space. But it is not empty space: the manual-bureau category is large and mature, one incumbent PMS vendor (Healthbridge) has already shipped adjacent agentic-AI + WhatsApp tech, and one global AI entrant (HealthOrbit) is marketing directly at the rejection-prevention piece. The WhatsApp gap-billing collections angle looks like the least-contested part of the idea; claims-rejection-prevention has the most (nascent) competitive shadow.

No SA healthtech VC funding was found specifically targeting billing/RCM/claims automation as of 2026 — read this as either genuine unclaimed white space, or as a signal local investors haven't yet seen this as venture-scale. Worth a direct gut-check with 1–2 SA healthtech VCs before committing capital.

---

## Regulatory Considerations (Non-Negotiable)

**Updated 2026-08 — see `08_verification_2026-08.md` for full sourcing.** One new item below (the Debt Collectors Act) is a genuine structural risk, not just a compliance checkbox, and should be resolved with a lawyer before the patient gap-billing product goes anywhere near a paying practice.

Before touching any patient data in a production environment:

- **POPIA compliance** — Patient data ("special personal information") is the most protected category. The practice is the Responsible Party; this company would be the Operator, requiring a written Operator Agreement (s21) covering written-instructions-only processing, confidentiality, security safeguards, an audit right for the practice, and immediate breach notification. Finalized **POPIA Health Information Regulations came into force 27 Feb 2026** and specifically govern processing of health data for "managing medical-scheme claims" — build compliance against this current regulation, not the older general POPIA framework alone. Solvable with standard legal documentation; not a structural blocker.
- **HPCSA — genuinely unclear boundary on coding assistance.** No explicit HPCSA guidance was found on whether suggesting an ICD-10 code counts as clinical judgment vs. administrative flagging. The safe framing until this is resolved: the product should *flag inconsistencies and invalid code combinations for practitioner confirmation*, never *recommend or select* the code. Separately, **HPCSA's Booklet 20 (AI Ethics Guidelines) was revised 20 November 2025** and requires disclosure to patients whenever AI is used in their care/billing workflow, with the practitioner remaining the accountable decision-maker and required to document their review of AI output — this directly applies to any AI-driven coding-assistance or rejection-analysis feature.
- **Debt Collectors Act — real structural risk, not yet resolved.** Charging a percentage of *patient gap payments collected* (as opposed to chasing medical schemes for rejected claims) plausibly makes this company a "debt collector" under the Debt Collectors Act 114 of 1998 — the statutory definition ("for reward collects debts owed to another on the latter's behalf") has no friendly-reminder carve-out, and third-party medical-debt-recovery agencies in SA are confirmed to require registration with the Council for Debt Collectors (CFDC). Operating without registering could be a criminal offence. Two paths: (a) register with the CFDC, or (b) restructure the gap-collections revenue line as a flat SaaS/messaging fee rather than a % of amounts collected, to avoid the "for reward" trigger. **This must be resolved with a lawyer before Solution 3 (Patient Gap Billing Follow-Up) is sold on a contingency basis.** Note: this risk applies specifically to patient-side gap collection — chasing medical schemes for rejected/short-paid claims is legally distinct and does not appear to trigger this Act.
- **HPCSA fee-splitting** — a genuine service fee for recovery work (even calculated as a % of collections) is distinguishable from prohibited fee-splitting/profit-sharing, since the company is taking a "commensurate part" in the work. This is the same structure existing SA billing-outsourcing companies (EBMAA, ClaimCare) already operate under, and industry-standard rates run 4–9% of collections/turnover — the 15–20% figure floated in `05_solutions.md` is meaningfully above that range and should be benchmarked against recovery-specific (not general billing) competitors, or reconsidered.
- **Split-billing vs. balance-billing** — HPCSA Booklet 19 explicitly prohibits split-billing (hiding the true charge across two invoices) but explicitly permits balance-billing (fully disclosing the gap amount to both scheme and patient). The reconciliation/gap-billing product should be built to enforce/prove balance-billing compliance, which is a selling point, not just a constraint.
- **CMS (Council for Medical Schemes)** — Any system that interacts with medical aid claims must understand CMS regulations on claim submission. Separately, entities that administer claims *on behalf of a scheme* require CMS accreditation under the Medical Schemes Act (s58) — this company sits on the *provider* side and likely doesn't trigger that requirement, but confirm the product never drifts into scheme-side adjudication functions.
- **Cyber liability insurance** — Before handling any patient financial data at scale.

Get a healthcare data compliance consultant **and a lawyer versed in the Debt Collectors Act** to review before any production launch. This is not optional.

---

## The Honest Timeline

| Phase | What | When |
|-------|------|------|
| Now | Focus on accounting sector — first customers, first revenue | Months 1–3 |
| Month 3 | Have 3 conversations with billing people — validate the pain | Month 3 |
| Month 4 | If validated: offer rejection follow-up as a manual service to 2 practices | Month 4–6 |
| Month 7 | If service works: decide whether to build the automation layer | Month 7+ |
| Month 12+ | If building: start with rejection intelligence + patient follow-up bot | Year 2 |

The accounting sector is the training ground. The processes, the automation patterns, the client relationships — all of it transfers. Medical billing is the same playbook with higher stakes.
