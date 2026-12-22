// Saved results from the real ClaimGuard AI app, run on its synthetic sample claims.
const CLAIMS = [
 {
  "id": "CLM-2026-1001",
  "title": "Dengue fever at a network hospital",
  "amount": 38450.0,
  "score": 1.2,
  "decision": "Approve",
  "advice": "Low fraud risk and admissible. Approve for settlement as computed.",
  "reasons": [],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1001 with 4 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 4 document type(s): claim_form, discharge_summary, hospital_bill, prescription."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 34 claim fields and 12 bill line items (billed ₹38,450, claimed ₹38,450)."
   ],
   [
    "validate",
    "Document Validation",
    "16/16 validation checks passed; 0 document issue(s)."
   ],
   [
    "knowledge",
    "Knowledge Retrieval",
    "policy found; member verified; hospital HSP-TG-0101; diagnosis -> dengue fever (icd10); 1 past claim(s); 0 registry hit(s)."
   ],
   [
    "billing",
    "Billing Audit",
    "Bill ₹38,450 ratio 0.45x typical; 0 overpriced item(s); 0 duplicate(s)."
   ],
   [
    "history",
    "Claim History",
    "0 claim(s) in last 12 months; 0 registry hit(s)."
   ],
   [
    "medical",
    "Medical Coherence",
    "Diagnosis 'dengue fever' (A90); 0 unrelated item(s); LOS 4 vs typical 2-6."
   ],
   [
    "policy",
    "Policy & Coverage",
    "Admissible; policy 1292 days old; 0 timing/disclosure finding(s)."
   ],
   [
    "provider",
    "Provider Risk",
    "Sunrise Multispeciality Hospital (mid, network, risk 0.08); 0 finding(s)."
   ],
   [
    "ml_scoring",
    "ML Risk Scoring",
    "Fraud probability 0.03 (anomaly 0/100); drivers: no strong drivers."
   ],
   [
    "decision",
    "Fraud Risk Decision",
    "Fraud score 1.2 (Genuine) = 0.55x rules 0.0 + 0.45x ML 2.7 -> AUTO_APPROVE."
   ],
   [
    "settlement",
    "Settlement",
    "APPROVED: net payable ₹37,950 of ₹38,450 claimed."
   ],
   [
    "report",
    "Report",
    "Report ready: status AUTO_APPROVE, score 1.2, payable ₹37,950."
   ]
  ]
 },
 {
  "id": "CLM-2026-1002",
  "title": "Appendix surgery, room above the policy cap",
  "amount": 128300.0,
  "score": 0.8,
  "decision": "Approve",
  "advice": "Low fraud risk and admissible. Approve for settlement as computed.",
  "reasons": [],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1002 with 4 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 4 document type(s): claim_form, discharge_summary, hospital_bill, prescription."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 34 claim fields and 13 bill line items (billed ₹1,28,300, claimed ₹1,28,300)."
   ],
   [
    "validate",
    "Document Validation",
    "16/16 validation checks passed; 0 document issue(s)."
   ],
   [
    "knowledge",
    "Knowledge Retrieval",
    "policy found; member verified; hospital HSP-KA-0207; diagnosis -> acute appendicitis (icd10); 0 past claim(s); 0 registry hit(s)."
   ],
   [
    "billing",
    "Billing Audit",
    "Bill ₹1,28,300 ratio 0.49x typical; 0 overpriced item(s); 0 duplicate(s)."
   ],
   [
    "history",
    "Claim History",
    "0 claim(s) in last 12 months; 0 registry hit(s)."
   ],
   [
    "medical",
    "Medical Coherence",
    "Diagnosis 'acute appendicitis' (K35.80); 0 unrelated item(s); LOS 3 vs typical 2-5."
   ],
   [
    "policy",
    "Policy & Coverage",
    "Admissible; policy 1573 days old; 0 timing/disclosure finding(s)."
   ],
   [
    "provider",
    "Provider Risk",
    "CityCare Super Speciality Hospital (premium, network, risk 0.05); 0 finding(s)."
   ],
   [
    "ml_scoring",
    "ML Risk Scoring",
    "Fraud probability 0.02 (anomaly 0/100); drivers: no strong drivers."
   ],
   [
    "decision",
    "Fraud Risk Decision",
    "Fraud score 0.8 (Genuine) = 0.55x rules 0.0 + 0.45x ML 1.8 -> AUTO_APPROVE."
   ],
   [
    "settlement",
    "Settlement",
    "APPROVED: net payable ₹67,200 of ₹1,28,300 claimed."
   ],
   [
    "report",
    "Report",
    "Report ready: status AUTO_APPROVE, score 0.8, payable ₹67,200."
   ]
  ]
 },
 {
  "id": "CLM-2026-1003",
  "title": "Typhoid, long stay, repeat claimant",
  "amount": 56050.0,
  "score": 49.4,
  "decision": "Human review",
  "advice": "Route to a senior claims assessor / medical officer for manual review before settlement.",
  "reasons": [
   "2 previous claims in the last 12 months, all at the same hospital (Greenvalley Hospital): 2026-03-02 Acute gastroenteritis ₹32,000, 2026-07-15 Viral fever ₹28,500",
   "Length of stay 7 days exceeds the typical 3-6 days for typhoid fever",
   "Clinical notes show recovery by day 4 but patient was kept 3 more day(s)"
  ],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1003 with 4 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 4 document type(s): claim_form, discharge_summary, hospital_bill, prescription."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 34 claim fields and 13 bill line items (billed ₹56,050, claimed ₹56,050)."
   ],
   [
    "validate",
    "Document Validation",
    "16/16 validation checks passed; 0 document issue(s)."
   ],
   [
    "knowledge",
    "Knowledge Retrieval",
    "policy found; member verified; hospital HSP-TG-0333; diagnosis -> typhoid fever (icd10); 2 past claim(s); 0 registry hit(s)."
   ],
   [
    "billing",
    "Billing Audit",
    "Bill ₹56,050 ratio 1.02x typical; 0 overpriced item(s); 0 duplicate(s)."
   ],
   [
    "history",
    "Claim History",
    "2 claim(s) in last 12 months; 0 registry hit(s)."
   ],
   [
    "medical",
    "Medical Coherence",
    "Diagnosis 'typhoid fever' (A01.0); 0 unrelated item(s); LOS 7 vs typical 3-6."
   ],
   [
    "policy",
    "Policy & Coverage",
    "Admissible; policy 405 days old; 1 timing/disclosure finding(s)."
   ],
   [
    "provider",
    "Provider Risk",
    "Greenvalley Hospital (mid, non-network, risk 0.38); 3 finding(s)."
   ],
   [
    "ml_scoring",
    "ML Risk Scoring",
    "Fraud probability 0.23 (anomaly 40/100); drivers: Bill vs typical cost, Highest item vs tariff, Provider risk index."
   ],
   [
    "decision",
    "Fraud Risk Decision",
    "Fraud score 49.4 (Suspicious) = 0.55x rules 71.4 + 0.45x ML 22.5 -> HUMAN_REVIEW."
   ],
   [
    "settlement",
    "Settlement",
    "PROVISIONAL - pending human review: net payable ₹49,995 of ₹56,050 claimed."
   ],
   [
    "report",
    "Report",
    "Report ready: status HUMAN_REVIEW, score 49.4, payable ₹49,995."
   ]
  ]
 },
 {
  "id": "CLM-2026-1004",
  "title": "Fever billed at ₹1.2 lakh, edited bill",
  "amount": 120000.0,
  "score": 97.5,
  "decision": "Fraud investigation",
  "advice": "Hold payment. Refer to Special Investigation Unit (SIU) for field verification. Coverage issues: Initial waiting period: illness claim 25 days after inception (< 30 days)",
  "reasons": [
   "Possible document tampering in hospital_bill.pdf: PDF produced/edited with image-editing software ('photoshop'); PDF modified 5 day(s) after creation (28-Oct-2026 -> 02-Nov-2026)",
   "Bill does not tally: grand total ₹1,20,000 but line items add up to ₹1,23,300 (₹3,300 less than the items)",
   "Total bill ₹1,20,000 is 4.9x the typical maximum ₹24,500 for viral fever at a small clinic"
  ],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1004 with 3 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 3 document type(s): claim_form, discharge_summary, hospital_bill."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 33 claim fields and 9 bill line items (billed ₹1,20,000, claimed ₹1,20,000)."
   ],
   [
    "validate",
    "Document Validation",
    "11/15 validation checks passed; 4 document issue(s)."
   ],
   [
    "knowledge",
    "Knowledge Retrieval",
    "policy found; member verified; hospital HSP-TG-0450; diagnosis -> viral fever (icd10); 0 past claim(s); 0 registry hit(s)."
   ],
   [
    "billing",
    "Billing Audit",
    "Bill ₹1,20,000 ratio 4.9x typical; 5 overpriced item(s); 1 duplicate(s)."
   ],
   [
    "history",
    "Claim History",
    "0 claim(s) in last 12 months; 0 registry hit(s)."
   ],
   [
    "medical",
    "Medical Coherence",
    "Diagnosis 'viral fever' (R50.9); 3 unrelated item(s); LOS 5 vs typical 0-3."
   ],
   [
    "policy",
    "Policy & Coverage",
    "1 coverage issue(s); policy 25 days old; 1 timing/disclosure finding(s)."
   ],
   [
    "provider",
    "Provider Risk",
    "Shree Sai Clinic & Nursing Home (small_clinic, non-network, risk 0.82); 4 finding(s)."
   ],
   [
    "ml_scoring",
    "ML Risk Scoring",
    "Fraud probability 0.95 (anomaly 100/100); drivers: Bill vs typical cost, Highest item vs tariff, Provider risk index."
   ],
   [
    "decision",
    "Fraud Risk Decision",
    "Fraud score 97.5 (High Fraud Risk) = 0.55x rules 99.6 + 0.45x ML 95.0 [critical override] -> SIU_INVESTIGATION."
   ],
   [
    "siu",
    "SIU Investigation",
    "Opened P1 - Critical SIU case with 12 task(s); payment of ₹1,20,000 on hold."
   ],
   [
    "report",
    "Report",
    "Report ready: status SIU_INVESTIGATION, score 97.5, payable -."
   ]
  ]
 },
 {
  "id": "CLM-2026-1005",
  "title": "Angioplasty, undeclared diabetes",
  "amount": 362400.0,
  "score": 33.3,
  "decision": "Human review",
  "advice": "Route to a senior claims assessor / medical officer for manual review before settlement. Coverage issues: Undeclared pre-existing condition(s) (diabetes, hypertension) within 36-month PED window - refer to underwriting",
  "reasons": [
   "Discharge summary records diabetes, hypertension for 6 years, but none was declared at proposal; policy is only 245 days old (possible non-disclosure)"
  ],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1005 with 4 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 4 document type(s): claim_form, discharge_summary, hospital_bill, prescription."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 35 claim fields and 14 bill line items (billed ₹3,62,400, claimed ₹3,62,400)."
   ],
   [
    "validate",
    "Document Validation",
    "16/16 validation checks passed; 0 document issue(s)."
   ],
   [
    "knowledge",
    "Knowledge Retrieval",
    "policy found; member verified; hospital HSP-KA-0207; diagnosis -> coronary artery disease (icd10); 0 past claim(s); 0 registry hit(s)."
   ],
   [
    "billing",
    "Billing Audit",
    "Bill ₹3,62,400 ratio 0.5x typical; 0 overpriced item(s); 0 duplicate(s)."
   ],
   [
    "history",
    "Claim History",
    "0 claim(s) in last 12 months; 0 registry hit(s)."
   ],
   [
    "medical",
    "Medical Coherence",
    "Diagnosis 'coronary artery disease' (I25.10); 0 unrelated item(s); LOS 4 vs typical 3-7."
   ],
   [
    "policy",
    "Policy & Coverage",
    "1 coverage issue(s); policy 245 days old; 2 timing/disclosure finding(s)."
   ],
   [
    "provider",
    "Provider Risk",
    "CityCare Super Speciality Hospital (premium, network, risk 0.05); 0 finding(s)."
   ],
   [
    "ml_scoring",
    "ML Risk Scoring",
    "Fraud probability 0.22 (anomaly 24/100); drivers: Undeclared pre-existing disease."
   ],
   [
    "decision",
    "Fraud Risk Decision",
    "Fraud score 33.3 (Suspicious) = 0.55x rules 43.0 + 0.45x ML 21.5 -> HUMAN_REVIEW."
   ],
   [
    "settlement",
    "Settlement",
    "PROVISIONAL - pending human review: net payable ₹3,61,900 of ₹3,62,400 claimed."
   ],
   [
    "report",
    "Report",
    "Report ready: status HUMAN_REVIEW, score 33.3, payable ₹3,61,900."
   ]
  ]
 },
 {
  "id": "CLM-2026-1006",
  "title": "Fracture, discharge summary missing",
  "amount": 92200.0,
  "score": null,
  "decision": "Ask for documents",
  "advice": "Request missing documents from claimant.",
  "reasons": [],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1006 with 2 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 2 document type(s): claim_form, hospital_bill."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 27 claim fields and 11 bill line items (billed ₹92,200, claimed ₹92,200)."
   ],
   [
    "validate",
    "Document Validation",
    "10/12 validation checks passed; BLOCKING - missing discharge_summary; 2 document issue(s)."
   ],
   [
    "request_docs",
    "Document Request",
    "Claim paused - requested 2 item(s) from the claimant."
   ],
   [
    "report",
    "Report",
    "Report ready: status PENDING_DOCUMENTS, score n/a, payable -."
   ]
  ]
 },
 {
  "id": "CLM-2026-1007",
  "title": "Bill already settled by another insurer",
  "amount": 27850.0,
  "score": 74.0,
  "decision": "Fraud investigation",
  "advice": "Hold payment. Refer to Special Investigation Unit (SIU) for field verification.",
  "reasons": [
   "Duplicate claim: hospital bill SMC/IP/2026/08812 was already claimed with Other Insurer (simulated registry) (policy OTH-HL-77821) on 2026-10-20 for ₹27,850 - status SETTLED - FULL AMOUNT",
   "Claim form declares no other health policy, but the industry registry shows another active policy"
  ],
  "trace": [
   [
    "intake",
    "Claim Intake",
    "Registered claim CLM-2026-1007 with 3 document(s)."
   ],
   [
    "classify",
    "Document Classifier",
    "Identified 3 document type(s): claim_form, discharge_summary, hospital_bill."
   ],
   [
    "extract",
    "Data Extraction",
    "Extracted 34 claim fields and 12 bill line items (billed ₹27,850, claimed ₹27,850)."
   ],
   [
    "validate",
    "Document Validation",
    "15/15 validation checks passed; 0 document issue(s)."
   ],
   [
    "knowledge",
    "Knowledge Retrieval",
    "policy found; member verified; hospital HSP-KL-0120; diagnosis -> acute gastroenteritis (icd10); 0 past claim(s); 1 registry hit(s)."
   ],
   [
    "billing",
    "Billing Audit",
    "Bill ₹27,850 ratio 0.62x typical; 0 overpriced item(s); 0 duplicate(s)."
   ],
   [
    "history",
    "Claim History",
    "0 claim(s) in last 12 months; 1 registry hit(s)."
   ],
   [
    "medical",
    "Medical Coherence",
    "Diagnosis 'acute gastroenteritis' (A09); 0 unrelated item(s); LOS 2 vs typical 1-4."
   ],
   [
    "policy",
    "Policy & Coverage",
    "Admissible; policy 981 days old; 0 timing/disclosure finding(s)."
   ],
   [
    "provider",
    "Provider Risk",
    "Seaside Medical Centre (mid, network, risk 0.12); 0 finding(s)."
   ],
   [
    "ml_scoring",
    "ML Risk Scoring",
    "Fraud probability 0.56 (anomaly 0/100); drivers: Duplicate in industry registry, Bill vs typical cost."
   ],
   [
    "decision",
    "Fraud Risk Decision",
    "Fraud score 74.0 (High Fraud Risk) = 0.55x rules 80.0 + 0.45x ML 55.8 [critical override] -> SIU_INVESTIGATION."
   ],
   [
    "siu",
    "SIU Investigation",
    "Opened P1 - Critical SIU case with 5 task(s); payment of ₹27,850 on hold."
   ],
   [
    "report",
    "Report",
    "Report ready: status SIU_INVESTIGATION, score 74.0, payable -."
   ]
  ]
 }
];
