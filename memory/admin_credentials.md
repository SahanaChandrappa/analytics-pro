# Admin Credentials

## Admin Dashboard Access

**URL:** https://your-domain.com/admin

**Username:** admin

**Password:** AqSwDeFrGtHyJuKiLop@123

---

## Email Configuration

**Service:** Resend

**Notification Email:** info@statzenanalytics.com

**Note:** You need to obtain a Resend API key from https://resend.com and update it in `/app/backend/.env`

Current placeholder: `RESEND_API_KEY=your_resend_api_key_here`

---

## How to Get Resend API Key:

1. Go to https://resend.com
2. Sign up for a free account
3. Verify your email
4. Go to Dashboard → API Keys
5. Click "Create API Key"
6. Copy the key (starts with `re_...`)
7. Update `/app/backend/.env` with your actual key
8. Restart backend: `sudo supervisorctl restart backend`

**Free Tier:** 100 emails/day, 3,000 emails/month
