# Post-Deployment SEO & Indexing Checklist

Follow these exact steps after pushing the latest commit to ensure Google India indexes all 32 crawlable pages within 48 to 72 hours.

---

## 1. Google Search Console Setup
- [ ] Visit [Google Search Console](https://search.google.com/search-console).
- [ ] Add Property: `https://vediqacademy.com` (Domain or URL Prefix).
- [ ] Verify ownership via HTML tag (already added in `<head>` placeholder) or DNS TXT record.
- [ ] Navigate to **Sitemaps** > Enter `sitemap.xml` > Click **Submit**.
- [ ] Confirm status says **Success** and 32 discovered pages are recognized.

---

## 2. Inspect & Request Indexing for Core URLs
Manually inspect the following high-priority commercial URLs in Search Console and click **Request Indexing**:
- [ ] `https://vediqacademy.com/` (Homepage)
- [ ] `https://vediqacademy.com/vedic-maths-classes-for-kids.html`
- [ ] `https://vediqacademy.com/tratak-concentration-for-children.html`
- [ ] `https://vediqacademy.com/brain-development-program-for-kids.html`
- [ ] `https://vediqacademy.com/fees.html`
- [ ] `https://vediqacademy.com/demo.html`
- [ ] `https://vediqacademy.com/curriculum.html`
- [ ] `https://vediqacademy.com/vedic-maths-classes-pune.html`
- [ ] `https://vediqacademy.com/vedic-maths-classes-bangalore.html`

---

## 3. Google Business Profile (Local SEO)
- [ ] Create a [Google Business Profile](https://business.google.com/) for "VedIQ Academy".
- [ ] Category: **Educational Institution** or **Vedic Math School**.
- [ ] Add official center addresses in Pune / Bangalore.
- [ ] Link website directly to `https://vediqacademy.com`.

---

## 4. Google Analytics 4 (GA4) Configuration
- [ ] In Google Analytics, create a GA4 Web Data Stream for `vediqacademy.com`.
- [ ] Copy the Measurement ID (`G-XXXXXXXXXX`).
- [ ] Replace `G-Y2L0B0DW1W` with your active GA4 ID in `index.html` and key pages.
- [ ] Verify real-time pageviews and conversion events:
  - Event: `book_demo_click`
  - Event: `whatsapp_admissions_click`
  - Event: `parent_portal_login`
