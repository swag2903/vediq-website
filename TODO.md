# Founder Action Items & Production Setup Guide

This document outlines the mandatory operational and account configuration items required from the VedIQ Academy founders (Dr. Ujwal Vyas, Mr. Atish Gulhane, Mr. Swagatam Shukla) to bring all payment, email, and legal integrations live.

---

## 1. Statutory & Legal Entity Configuration
Please replace the following placeholders in `terms.html`, `privacy-policy.html`, and `refund-policy.html`:
- [ ] **Registered Legal Entity Name:** Replace `[Legal Entity Name: e.g., VedIQ Gurukul Education Private Limited]` with your officially registered entity from MCA / Registrar of Companies.
- [ ] **Registered Office Address:** Replace `[Registered Office Address: City, State, PIN]` in the legal footers with your actual registered center or corporate address.
- [ ] **GSTIN Registration Number:** Replace `[GSTIN: 27AAAAA0000A1Z5]` with your official 15-digit GST identification number once registered.
- [ ] **Grievance Officer Name:** In `privacy-policy.html`, update the official contact name and address of the designated DPDP Grievance Redressal Officer.

---

## 2. Payment Gateway Production Keys (Razorpay)
In `api/create-order.js` and `api/verify-payment.js`, the backend securely reads keys from Environment Variables.
- [ ] Go to [Razorpay Dashboard](https://dashboard.razorpay.com/) > **Settings** > **API Keys**.
- [ ] Generate your **Live Key ID** and **Live Key Secret**.
- [ ] In your Vercel Project Settings > **Environment Variables**, set:
  - `RAZORPAY_KEY_ID`: `rzp_live_...`
  - `RAZORPAY_KEY_SECRET`: `...`
- [ ] In your Razorpay Webhooks settings, add: `https://vediqacademy.com/api/verify-payment`.

---

## 3. Official Email OTP Delivery (Gmail SMTP or Resend)
To dispatch official 6-digit verification codes to parents directly from `myvediqacademy@gmail.com`:
- [ ] **Option A: Official Gmail App Password (Recommended & Free)**
  1. Log into `myvediqacademy@gmail.com`.
  2. Visit [Google Account Security](https://myaccount.google.com/security).
  3. Ensure **2-Step Verification** is turned ON.
  4. Search for **App passwords** (or visit [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)).
  5. Create an App password named "VedIQ Parent Portal".
  6. Copy the 16-character generated code.
  7. In Vercel Environment Variables, set:
     - `GMAIL_USER`: `myvediqacademy@gmail.com`
     - `GMAIL_APP_PASSWORD`: `16-letter-app-password`
- [ ] **Option B: Resend API (Domain Delivery)**
  - If delivering from `admissions@vediqacademy.com`, verify your domain DNS records at [resend.com/domains](https://resend.com/domains) and set `RESEND_API_KEY` in Vercel.

---

## 4. Real Parent Testimonials & Video Assets
To maintain authentic trust without fabricated claims:
- [ ] Record 2 to 3 short (60-second) video testimonials with real parents whose children attend the live Gurukul batches.
- [ ] Upload to YouTube as Unlisted/Public and replace demo embed URLs in `index.html` and `parent.html`.
- [ ] Obtain written parental consent before featuring any student's photo or voice recording on the public website.
