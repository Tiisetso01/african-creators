# Medical Billing in SA — How It Actually Works

## The Players

| Player | Who They Are | Role |
|--------|-------------|------|
| **Practice** | GP, specialist, physio, dentist, allied health | Provides the service, submits the claim |
| **Patient** | The person being treated | Has medical aid, pays the gap |
| **Medical Aid** | Discovery, Momentum, Bonitas, GEMS, Medihelp, Bestmed | Pays the portion they cover |
| **Billing Person** | Receptionist or dedicated billing admin | Does all the admin work |
| **Billing Software** | GoodX, Elixir-Live, Healthbridge, Rx Systems | The system they capture everything into |
| **Billing Company** | Outsourced billing bureaus | Some practices outsource billing entirely |

---

## The Codes — Why This Is Complex

Every claim submitted to a medical aid must contain three types of codes correctly combined:

### ICD-10 Codes (Diagnosis)
What was wrong with the patient. Over 70,000 codes exist. Example:
- `J06.9` — Acute upper respiratory infection, unspecified (common cold)
- `M54.5` — Low back pain
- `E11.9` — Type 2 diabetes without complications

The code must match the procedure. If they don't align, the claim is rejected.

### Procedure / Tariff Codes
What the doctor did. Based on the NHRPL (National Health Reference Price List) or medical aid-specific tariff schedules. Example:
- `0190` — Consultation, new patient, level 1
- `0191` — Consultation, established patient
- `2540` — ECG with interpretation

### NAPPI Codes
Medicines and consumables dispensed. Each product has a unique NAPPI number. These are included when the practice dispenses medication or uses consumables.

---

## The Monthly Cycle

### Daily — Consultation and Capture
```
Patient arrives → receptionist verifies medical aid membership
    │
    ├── Check if patient's benefits are still active
    ├── Check if pre-authorisation is required for the procedure
    │       └── If yes: call medical aid, wait on hold, get auth number
    │
Doctor sees patient
    │
    ├── Doctor records diagnosis and procedures on encounter form or in system
    │
Billing person captures the claim:
    ├── Select correct ICD-10 code(s) for the diagnosis
    ├── Select correct procedure/tariff code(s)
    ├── Add NAPPI codes if medication was dispensed
    ├── Attach pre-auth number if applicable
    └── Submit claim electronically to medical aid via billing software
```

### Daily to Weekly — Claims Processing
```
Medical aid receives claim
    │
    ├── Auto-adjudication: claim processed immediately if codes are clean
    │       └── Payment reflects on next payment run (weekly or bi-weekly)
    │
    └── Manual review: flagged if:
            ├── Code combination is unusual
            ├── Pre-auth missing or expired
            ├── Patient benefits exhausted
            ├── Duplicate claim detected
            └── Provider not registered on patient's plan
```

### Monthly — Reconciliation and Collections
```
Billing person pulls statement from medical aid portal
    │
    ├── Match payments received against claims submitted
    ├── Identify short-payments (medical aid paid less than claimed)
    ├── Identify rejections (medical aid paid nothing)
    ├── Identify pending claims (still processing)
    │
For each rejection:
    ├── Read the rejection reason code
    ├── Investigate: wrong code? missing auth? patient not covered?
    ├── Correct the claim
    └── Resubmit — and wait again
    │
For each short-payment:
    ├── Calculate the gap (difference between claimed and paid)
    ├── Generate patient statement for the gap amount
    └── Send to patient — and then chase for payment
    │
For outstanding patient accounts:
    ├── Print or email statements
    ├── Follow up by phone or SMS
    └── Escalate to debt collection if 90+ days overdue
```

---

## The Medical Aids and How They Differ

**Updated 2026-08 — see `08_verification_2026-08.md` for full sourcing.** The table below was corrected against the CMS 2024/25 Annual Report; the original figures materially understated GEMS.

| Medical Scheme | Market Share (by beneficiaries, 2024/25) | Key Notes |
|-------------|-------------|-----------|
| **Discovery Health Medical Scheme** | ~33% | Still #1, most complex rules, highest tariffs, fastest processing |
| **GEMS** | ~21% | Government Employees Medical Scheme — now the clear #2 scheme by size (up from ~1.5% in 2006), largest restricted scheme, own workflow quirks |
| **Bonitas** | ~8% (729,904 beneficiaries) | Migrating administrators from Medscheme to **Momentum Health, effective June 2026** — a live ~750,000-member transition |
| **Momentum Health** (as a scheme) | ~3% (296,119 beneficiaries) | Distinct from "Momentum Health" the *administrator* — as administrator (post-Bonitas migration) it becomes the clear #2 administrator behind Discovery |
| **Medihelp** | ~2% (198,501 beneficiaries) | Smaller than previously assumed |
| **Bestmed** | ~2.5% (228,968 beneficiaries) | Known for good service levels |
| **Remaining ~60 schemes** | ~20% combined | Industry has 70 registered schemes total (down from 131 in 2005); top 10 schemes hold ~80% of total membership |

Note: market-share figures for schemes and for *administrators* (Discovery Health, Momentum Health, Medscheme) are commonly conflated in casual sources — a scheme and its administrator are legally distinct. As of 2026, Discovery and Medscheme are roughly tied at the top of the administrator market (~32% each), with Momentum Health rising to ~30% once the Bonitas migration completes.

A busy GP practice deals with all of them simultaneously. Each has its own:
- Submission portal or EDI channel
- Tariff schedule (what they'll pay for each code)
- Pre-authorisation requirements
- Rejection reason codes
- Payment schedule
- Appeal process

---

## Pre-Authorisation — The Biggest Time Sink

Some procedures require the medical aid's approval **before** the patient is treated. Without it, the claim is rejected regardless of how correct the coding is.

**Procedures commonly requiring pre-auth:**
- Hospital admissions
- MRI and CT scans
- Certain specialist consultations
- Surgical procedures
- Chronic medication registration
- Oncology treatment

**The pre-auth process:**
1. Billing person or nurse calls the medical aid's pre-auth line
2. Wait on hold — average 15–45 minutes per call
3. Provide: patient details, diagnosis, procedure codes, treating doctor details
4. Medical aid gives a reference number (valid for a specific date/period)
5. Reference number must be captured on every claim related to that episode

One hospital admission can require multiple pre-auths across different departments. A busy practice can spend 3–4 hours a day just on pre-authorisation calls.

---

## Tariff Negotiations and the Gap

**Correction (2026-08):** There is no longer a national reference price list. The NHRPL (National Health Reference Price List) was invalidated by a 2010 High Court ruling on procedural grounds and was never re-established. Any reference to "% of NHRPL" in older material is outdated.

Medical aids do not pay the full fee the doctor charges. Each scheme now sets and publishes **its own scheme-specific tariff schedule** — there is no shared national benchmark. This arguably makes the gap *harder* to predict than when NHRPL existed, since a practice must track each scheme's own opaque rate rather than one common reference point.

- Discovery's tariffs, Bonitas's tariffs, a hospital plan's tariffs — all independently set, all different
- The doctor charges their own rate (usually higher than any scheme's tariff)

The difference between what the doctor charges and what the scheme pays — still called the **gap** — is billed to the patient. This "gap cover" shortfall is significant enough that it supports its own separate gap-cover insurance sub-industry in South Africa.

Gap billing creates a second collections cycle on top of the medical aid collections cycle. Two sets of accounts to manage, two sets of follow-ups, two sets of outstanding balances.

---

## Annual Work (On Top of Daily/Monthly)

- **HPCSA renewal** — practitioners renew registration annually
- **BHF registration** — practices register with Board of Healthcare Funders to submit claims
- **Tariff schedule updates** — medical aids update tariffs annually, billing software must be updated
- **ICD-10 code updates** — codes change, retired codes cause rejections if not updated
- **Practice accreditation** — some medical aids require periodic re-accreditation
