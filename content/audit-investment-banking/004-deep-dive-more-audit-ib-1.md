---
id: deep-dive-more-audit-ib-1
title: Planning an audit: opinions, audit risk and the Sarbanes-Oxley response
unit: deep-dive-more-audit-ib
visuals: cmap:Audit opinion ; Materiality ; Audit risk ; Internal controls ; Fraud triangle ; Enron ; Sarbanes-Oxley | links
sources: Audit risk, Wikipedia => https://en.wikipedia.org/wiki/Audit_risk ;; Sarbanes-Oxley Act, Cornell Law School LII => https://www.law.cornell.edu/wex/sarbanes-oxley_act ;; Arthur Andersen, Wikipedia => https://en.wikipedia.org/wiki/Arthur_Andersen
---

## Why it matters

In this lesson: the Audit opinion, Materiality, Audit risk, Internal controls, the Fraud triangle, Enron and Sarbanes-Oxley.

An auditor has limited time and a huge set of transactions. How they decide where to dig explains why audits usually catch errors, why they sometimes miss fraud, and why US law changed so sharply after Enron.

## The basic idea

The goal of an audit is an **opinion**: a short formal statement on whether the financial statements are fairly presented, in all material respects. To give it, the auditor must keep **audit risk**, the risk of signing a clean opinion on statements that are materially wrong, acceptably low.

The **audit risk model** breaks that risk into three parts:

Audit risk = Inherent risk x Control risk x Detection risk.

**Inherent risk** is how likely an account is to be wrong before any controls, high for complex estimates and low for simple cash. **Control risk** is the chance the company's **internal controls** fail to catch an error. **Detection risk** is the chance the auditor's own tests miss it. The auditor can't change the first two, only assess them, so it sets detection risk by deciding how much testing to do.

## How it works

**Materiality** sets the size of error that matters, and the **fraud triangle** of pressure, opportunity and rationalisation tells the auditor where fraud risk is high, such as a sales team with aggressive bonus targets and weak approval controls.

Enron showed what happens when this fails. The energy company hid debt in off-balance-sheet partnerships and filed for bankruptcy in December 2001. Its auditor, Arthur Andersen, was convicted of obstruction of justice in 2002 and collapsed. The US responded with the **Sarbanes-Oxley Act**, signed in July 2002. It requires chief executives and chief financial officers to personally certify their financial reports, requires management to report on internal controls (section 404) with auditor review for larger companies, and created the Public Company Accounting Oversight Board to inspect audit firms.

Example: An auditor wants overall audit risk of 5 percent for revenue. Revenue at a fast-growing software firm has high inherent risk, assessed at 100 percent, and the controls are only fair, so control risk is 50 percent. Detection risk must be 0.05 / (1.0 x 0.5) = 10 percent. If controls were strong, at 25 percent control risk, detection risk could rise to 20 percent, and the auditor could test fewer transactions. Weak controls mean more testing.

## Watch out for

Low detection risk means more audit work, not less. Students often flip this. When inherent and control risk are high, the auditor must accept only a small chance of missing errors, so it gathers more and better evidence.

## Questions

Type: short
Q: What is the audit risk model?
A: Audit risk = inherent risk x control risk x detection risk
Also: AR = IR x CR x DR ; inherent times control times detection risk
Choices: Audit risk = materiality x sample size ; Audit risk = revenue x profit margin ; Audit risk = fees x hours
Why: The three risks multiply to give the chance of a wrong clean opinion.

Type: short
Q: Which component of audit risk can the auditor directly control?
A: Detection risk
Also: detection
Choices: Inherent risk ; Control risk ; Business risk
Why: The auditor sets detection risk through the nature, timing and amount of testing.

Type: short
Q: Target audit risk is 4 percent, inherent risk 80 percent and control risk 50 percent. What is the allowable detection risk?
A: 10 percent
Also: 10% ; 0.10
Choices: 2 percent ; 20 percent ; 40 percent
Why: 0.04 / (0.8 x 0.5) = 0.04 / 0.40 = 0.10.

Type: short
Q: If control risk rises, what must happen to detection risk to keep audit risk the same?
A: It must fall
Also: decrease ; go down ; lower
Choices: It must rise ; It stays the same ; It becomes zero
Why: Weaker controls must be offset by more auditor testing, which lowers detection risk.

Type: short
Q: In what year was the Sarbanes-Oxley Act signed?
A: 2002
Choices: 1933 ; 2008 ; 2010
Why: Congress passed it in July 2002 after the Enron and WorldCom scandals.

Type: short
Q: Which section of Sarbanes-Oxley requires management to report on internal controls?
A: Section 404
Also: 404
Choices: Section 101 ; Section 302 ; Section 906
Why: Section 404 requires a report on internal control over financial reporting, reviewed by auditors for larger companies.

Type: explain
Q: Why does an auditor do more testing at a company with weak internal controls?
Model: Weak controls raise control risk, meaning errors are more likely to slip through the company's own checks. To keep overall audit risk at an acceptable level, the auditor must lower detection risk, which means testing more transactions and seeking stronger evidence.
Why: The audit risk model ties the amount of testing directly to the risks the auditor assesses.
