# Viva Family Salon

Next.js App Router, TypeScript, CSS, Framer Motion. Original client photos converted to WebP.

## Run locally

WhatsApp defaults to the salon's number (+91 98613 22252). To override it, copy .env.example to .env.local and set NEXT_PUBLIC_WHATSAPP_NUMBER with the international country code. Optionally set NEXT_PUBLIC_GOOGLE_REVIEWS_URL to the public Google Maps listing or reviews page and NEXT_PUBLIC_GOOGLE_REVIEW_FORM_URL to the Google Business Profile review form link. Rebuild after changing these public settings.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run npm run build before deployment.

The booking form opens a prefilled WhatsApp chat. Customers send the message in WhatsApp and the salon confirms availability there. If the configured number is invalid, the form offers a copyable enquiry. The Reviews section links to configured Google review destinations and can accept private feedback via WhatsApp.

Before publishing, confirm the service menu, prices, contact details, opening hours and permission to publish the salon photographs.
