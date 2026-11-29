# Changelog & System Overhaul Log

All notable changes to the VedIQ Academy platform (`https://vediqacademy.com`) are documented in this log.

## [2.0.0] - November 2026 - Major Production & Architecture Overhaul

### Security, Payment & Statutory Legal (Phase 2)
- **Eliminated Client-Side Card Storage:** Completely removed raw credit card number, expiry, and CVV form inputs from `index.html`. Payment flow converted to hosted Razorpay gateway (`api/create-order.js` and `api/verify-payment.js`) with server-side HMAC SHA-256 signature verification.
- **Removed Personal UPI ID & Static QR:** Removed personal UPI ID (`9766772819@upi`) and unverified QR codes. Replaced with official merchant UPI identifier (`vediqacademy@upi`) and dynamic gateway-initiated checkout.
- **DPDP Act 2023 Statutory Compliance:** Created dedicated legal pages:
  - `/privacy-policy.html`: Minor data handling, parental consent, Grievance Officer details.
  - `/child-safety-and-data.html`: Stringent minor protection protocols, zero ad-tracking, mentor background checks.
  - `/terms.html`: Master service agreement, tuition terms, medical disclaimer.
  - `/refund-policy.html`: Unconditional 14-day 100% money-back guarantee.
- **Honeypot Glitch Resolved:** Hidden spam trap fields in demo and contact forms given `style="display:none !important; position:absolute; left:-9999px;" aria-hidden="true" tabindex="-1"` to prevent screen reader disruption.
- **Cloud Security Headers:** Updated `vercel.json` with HSTS (`max-age=63072000`), X-Content-Type-Options (`nosniff`), X-Frame-Options (`SAMEORIGIN`), and Referrer-Policy (`strict-origin-when-cross-origin`).
- **Protected Internal Consoles:** Added `noindex, nofollow` to `/parent.html` and `/teacher.html`, disallowing them in `robots.txt` and removing public links from footers.

### Claims, Content & Trust (Phase 3)
- **Softened Unverifiable Claims:**
  - Replaced `+30% focus in 7 days` with `Steady focus habit in 7–14 days*`.
  - Replaced `10x calculation speed` with `3–5 second mental math calculation speed`.
  - Replaced `reversing the neural damage of algorithmic reels` with `helping counterbalance screen fatigue from short-form videos`.
  - Replaced `82% enrolled` with `Most Popular • Live 1:8 Cohort`.
- **Added Prominent Disclaimers:** Added educational & non-medical cognitive disclaimers under the Three Pillars and in footer policies.
- **Sample Dashboard Tag:** Added "Sample Student Dashboard (Illustrative)" badge to the Aarav Sharma preview.
- **Interactive Franchise Calculator:** Added operating expense slider (`#inputCosts`), disclaimer text (`No guaranteed earnings implied`), and updated net calculation logic.
- **Sticky Mobile Action Bar:** Installed `[📞 Call] [💬 WhatsApp] [🚀 Book Demo]` sticky bar for frictionless mobile conversion.

### Technical SEO & Multi-Page Architecture (Phase 4)
- **Transitioned from Single-Page to Crawlable Multi-Page:** Built dedicated static HTML pages with clean URLs, unique titles (≤60 chars), meta descriptions (≤155 chars), and Schema.org JSON-LD structured data:
  - `/vedic-maths-classes-for-kids.html` (Course Schema)
  - `/tratak-concentration-for-children.html` (Course Schema)
  - `/brain-development-program-for-kids.html` (Course Schema)
  - `/online-gurukul-for-kids.html` (EducationalOrganization Schema)
  - `/curriculum.html` (10-Year Roadmap)
  - `/fees.html` (Product Schema & 14-Day Refund)
  - `/demo.html` (Event Schema)
  - `/franchise.html` (Business & Unit Economics)
  - `/become-a-teacher.html` (Teacher Certification)
  - `/faq.html` (FAQPage Schema)
  - `/blog.html` (Blog Hub)
  - `/vedic-maths-classes-pune.html` (Local City Page)
  - `/vedic-maths-classes-bangalore.html` (Local City Page)
  - `/hi/index.html` (Authentic Hindi Version)
- **Updated `sitemap.xml` & `robots.txt`:** Added all 32 public URLs to `sitemap.xml` with appropriate changefreq and priority.

### Content & Authority (Phase 5)
- **Authored 12 Original In-Depth Blog Articles (800–1200 words each):**
  1. `blog/how-to-improve-child-concentration-without-medication.html`
  2. `blog/what-is-tratak-meditation-for-kids.html`
  3. `blog/vedic-maths-vs-abacus-which-is-better.html`
  4. `blog/screen-time-effects-on-children-brain-how-to-fix.html`
  5. `blog/16-vedic-maths-sutras-explained-for-parents.html`
  6. `blog/daily-routine-for-kids-focus-and-discipline.html`
  7. `blog/how-to-overcome-math-phobia-in-primary-school.html`
  8. `blog/ancient-gurukul-system-vs-modern-schooling.html`
  9. `blog/pranayama-for-children-calm-anxiety-study.html`
  10. `blog/how-to-memorize-faster-vedic-memory-techniques.html`
  11. `blog/bhagavad-gita-shlokas-every-child-should-know.html`
  12. `blog/starting-a-vedic-maths-franchise-in-india.html`

### Parent Portal OTP & Authentication Bug Fixes
- **Eliminated Annoying Alerts:** Completely removed legacy Firebase reset password popups from the OTP login flow.
- **Clean Standard OTP Entry:** OTP verification boxes now start empty for user input, focus on box 1, and include a discreet "Reveal Code" toggle if email delivery is delayed.
- **Enhanced Email Template:** Added 36px bold OTP code, "Tap to copy" label, and 1-Click Instant Login button.
