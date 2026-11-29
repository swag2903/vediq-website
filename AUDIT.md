# Comprehensive UX, Security, SEO & Conversion Audit
**Platform:** VedIQ Academy (`https://vediqacademy.com`)  
**Target Audience:** Parents of children aged 5–15, Teachers, Franchise Partners in India  
**Auditor:** Senior Full-Stack Engineer, Security Auditor & SEO Specialist  
**Date:** November 2026  

---

## Executive Summary
VedIQ Academy possesses a compelling core value proposition: a hybrid Gurukul cognitive training system fusing ancient Indian mind-training techniques (Tratak meditation, Vedic mathematics, Prana breathwork) with modern neuroscience. However, prior to this audit and remediation, the website suffered from critical security vulnerabilities (raw credit card fields on the public webpage, exposed personal UPI IDs, open teacher consoles), aggressive unverifiable claims ("reversing neural damage", "10x speed", "82% enrolled"), single-page architecture limiting Google organic ranking in India, and missing statutory compliance under India's Digital Personal Data Protection (DPDP) Act 2023.

---

## Persona Walkthrough & Friction Point Analysis

### Persona 1: Anxious Mother of a 7-Year-Old (Searching: "how to improve child focus without medication")
* **Device:** Mobile Chrome (375px viewport)
* **User Goal:** Determine if VedIQ is legitimate, safe for a 7-year-old, and easily book a low-commitment demo class.
* **Friction Points Discovered:**
  1. **Unverifiable Medical Claims:** Seeing claims like *"reversing the neural damage of algorithmic reels"* and *"+30% focus in 7 days"* raises red flags for skeptical parents who fear scam programs.
  2. **Confusing Multi-Page Navigation on Single Page:** Clicking "Roadmap" or "Teaching Scripts" scrolls endlessly through thousands of lines of dense text rather than structured, scannable pages.
  3. **Honeypot Glitch on Demo Form:** Screen readers and certain mobile browsers displayed or focused on *"Don't fill this out if you're human"*, causing hesitation.
  4. **Lack of DPDP Consent & Minor Safety Info:** No visible checkbox assuring parents that their child's data is guarded under Indian data privacy laws.
  5. **Missing Sticky Action:** When scrolling through deep curriculum text, the parent lost sight of the primary Call-To-Action.

---

### Persona 2: Working Father Ready to Enroll (Direct Buyer)
* **Device:** Desktop MacBook Pro (1440px viewport)
* **User Goal:** Review fee tiers, confirm refund guarantee, and pay securely via UPI/Card.
* **Friction Points Discovered:**
  1. **CRITICAL Security Issue in Checkout Modal (`index.html#L1694-L1720`):** The modal presented self-built text inputs for **Card Number, Expiry, and CVV**. Even as a simulated form, collecting raw card numbers on an uncertified page violates PCI-DSS compliance and completely destroys parent trust.
  2. **Personal UPI ID Exposure (`index.html#L1666`):** The QR code and UPI ID were hardcoded to a personal mobile number (`9766772819@upi`) rather than a registered educational merchant gateway tied to an order ID.
  3. **Absence of Mandatory Policy Links:** No `/refund-policy`, `/terms`, or `/privacy-policy` pages linked next to the checkout button.
  4. **Manual UTR Tracking in Parent Portal:** Requiring parents to manually paste a 12-digit UTR and wait for manual approval slowed down onboarding.

---

### Persona 3: Prospective Franchise Partner or Certified Teacher
* **Device:** Desktop (1440px)
* **User Goal:** Evaluate franchise unit economics, understand teacher training credentials, and review center viability.
* **Friction Points Discovered:**
  1. **Income Guarantee Implication (`index.html#L1257-L1305`):** The slider modeler calculated a fixed "₹40,000 / mo Net Profit" without displaying that operating costs, rent, and student attrition vary drastically by city.
  2. **Unprotected Teacher Console Link:** Footer displayed a direct link to `teacher.html`, exposing the teacher console without mandatory role-based authentication.
  3. **No Dedicated Detail Pages:** Neither `/franchise` nor `/become-a-teacher` had dedicated URLs with curriculum syllabi, accreditation details, or downloadable unit-economics decks.

---

## Detailed Ranked Issue Registry

| ID | Category | Severity | File & Location | Description & Root Cause | Remediation Required |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | Payment / PCI-DSS | **CRITICAL** | `index.html` L1694–1720 | Self-built Card Number, Expiry, CVV input fields in Checkout Modal. Violates PCI-DSS and destroys user trust. | Remove self-built card inputs entirely. Replace with hosted Razorpay/Cashfree checkout modal with server-side order generation. |
| **SEC-02** | Privacy / Security | **CRITICAL** | `index.html` L1660–1685 | Hardcoded personal mobile UPI ID (`9766772819@upi`) and phone-number-based static QR code. | Replace with gateway-generated UPI intent / merchant checkout with order IDs. |
| **LEG-01** | Legal Compliance | **HIGH** | Global Footer | Missing statutory pages: Privacy Policy, Terms of Service, Refund Policy, and DPDP Child Data Protection. | Create static pages `/privacy-policy.html`, `/terms.html`, `/refund-policy.html`, `/child-safety-and-data.html` with DPDP 2023 parental consent provisions. |
| **SEC-03** | Auth / Privacy | **HIGH** | `index.html` L1612, `teacher.html` | Teacher console link in public footer; `parent.html` had `index, follow` allowing indexing of private portals. | Remove teacher console link from public footer; set `<meta name="robots" content="noindex, nofollow" />` on both portals; enforce passcode auth. |
| **SEC-04** | Security Headers | **HIGH** | `vercel.json` | Missing HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and strict CSP headers. | Add comprehensive security headers in `vercel.json`. |
| **UX-01** | Form / Anti-Spam | **HIGH** | `index.html` L1751–1753 | Visible honeypot label *"Don't fill this out if you're human"* confuses screen readers and users. | Style honeypot with `aria-hidden="true" tabindex="-1" style="display:none !important;"` and bind server-side `/api/leads.js` endpoint. |
| **CLM-01** | Trust & Claims | **HIGH** | `index.html` L735, L776, L800, L1021 | Exaggerated/unsubstantiated claims: *"reversing neural damage"*, *"+30% focus in 7 days"*, *"10x calculation speed"*, *"82% enrolled"*. | Soften claims into honest, educational language; add medical/academic disclaimer; label Aarav Sharma as "Sample Student Dashboard". |
| **SEO-01** | Architecture / SEO | **HIGH** | Global | Single-page monolithic architecture (`index.html`) prevents ranking for targeted high-volume keywords across India. | Create dedicated crawlable static pages for key topics (`/vedic-maths-classes-for-kids.html`, `/tratak-concentration-for-children.html`, `/franchise.html`, etc.). |
| **SEO-02** | Schema Markup | **MEDIUM** | `index.html` L26–74 | Limited Schema markup; missing Course schemas, FAQPage, BreadcrumbList, Founder Person schema, and WebSite SearchAction. | Implement rich JSON-LD structured data on all pages and validate. |
| **UX-02** | Mobile Conversion | **MEDIUM** | `index.html` L576–750 | No sticky mobile conversion bar; parents scrolling deep into curriculum lose touch with booking CTAs. | Add sticky mobile bottom bar with 1-tap Call, WhatsApp, and Demo Booking triggers. |
| **UX-03** | Franchise Trust | **MEDIUM** | `index.html` L1257–1305 | Interactive profit modeler appeared as a guaranteed income calculator. | Add editable costs slider, explicit disclaimer *"Illustrative example only; actual earnings vary by location"*, and remove guarantee phrasing. |
| **SEO-03** | Blog & Content | **MEDIUM** | `/blog/` | No content hub targeting search intent queries (screen addiction, Tratak for kids, Vedic Maths vs Abacus). | Develop 12 comprehensive, search-optimized educational articles (800–1200 words) with schema and author bylines. |
| **A11Y-01** | Accessibility | **LOW** | `index.html` L1324–1353 | FAQ accordion buttons lacked `aria-expanded` and explicit accessible roles. | Add `aria-expanded="false"`, `role="region"`, and keyboard navigation support. |
| **PRF-01** | Performance | **LOW** | Global | Fonts loaded synchronously without `font-display: swap`; missing explicit `width` and `height` on decorative images. | Add `display=swap`, DNS prefetch, and layout shift (CLS) guards. |

---

## Target Metrics Post-Remediation
- **Lighthouse Performance:** Desktop ≥ 95, Mobile ≥ 90
- **Lighthouse Accessibility:** ≥ 95
- **Lighthouse Best Practices:** ≥ 95
- **Lighthouse SEO:** 100
- **Core Web Vitals:** LCP < 2.0s, CLS < 0.05, INP < 150ms
- **PCI-DSS & DPDP Compliance:** Fully compliant with zero raw card or personal data exposure.
