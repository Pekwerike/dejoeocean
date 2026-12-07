# DejoeOcean Limited — Official Website Source Code

Modern, fast, responsive static website for **DejoeOcean Limited** — Maritime, Shipping Logistics & Oil-Sector Support in Lagos, Nigeria.

## Company Information Configured
- **Company Name:** DejoeOcean Limited
- **Primary Email:** `dejoeocean@yahoo.com`
- **Supply / Operations Email:** `supply@dejoeocean.com`
- **Phone / WhatsApp:** `+234 901 797 6721`
- **Head Office:** Number 8 Odunlami Street, Off Isashi Road, Lagos, Nigeria
- **Area of Coverage:** West Africa & Cameroon Seaports (Nigeria, Cameroon, Benin, Togo, Ghana, Côte d'Ivoire, Senegal, Guinea, Sierra Leone, Liberia, The Gambia, Mauritania & offshore terminals)

## All 13 Included Maritime Services
1. Clearing & Forwarding
2. Shipping Agency
3. Oil Marketing & Marine Bunkering
4. Cargo & Vessel Management
5. Fender Supply (24/7 West Africa & Cameroon Seaports)
6. Fresh Vegetable & Perishable Supply
7. Sludge & Slop Disposal
8. Chandling Provisions & Bonded Stores
9. Lube Oil Supply
10. Crew Change & Welfare
11. Ship Repairs & Maintenance
12. Marine Paints, Chemicals & Technical Spares
13. Marine Steel Plates & Structural Supply

## Folder Structure
- `index.html` — Homepage (Hero, Core Services Spotlight, About Overview, Interactive 13-Service Showcase, Nigerian Port Coverage, Contact & Map)
- `about.html` — Full Company Profile, Leadership & Customer Approach, Mission, Values, Vision & Compliance Standards
- `services.html` — Searchable & Filterable Full Catalog of All 13 Maritime Services with Direct Quote Triggers
- `contact.html` — Complete Contact Desk, Copy-to-Clipboard Actions, Interactive Vessel RFQ Form & Google Maps Location
- `css/styles.css` — Executive maritime design system & responsive layouts
- `js/services-data.js` — Single source of truth for company details & all 13 services
- `js/main.js` — Navigation drawer, category filters, search, service detail modal, and RFQ inquiry dispatch
- `assets/brand/` — AI-refined transparent emblems (light & dark), executive crest lockup (`dejoeocean-lockup.jpg`), and favicons
- `assets/images/` — 15 bespoke commercial maritime photographs for Hero, About, and all 13 services

## Local Preview
No build step or dependencies required! Open `index.html` directly in any browser, or run a local server:
```bash
python3 -m http.server 8080
```

## Connecting Custom Domain (`dejoeocean.com`) & `supply@dejoeocean.com`
- **Custom Domain:** When you register `dejoeocean.com`, add a `CNAME` file containing `dejoeocean.com` (or configure custom domain DNS A/CNAME records in your hosting dashboard).
- **Branded Email (`supply@dejoeocean.com`):** Note that a custom email inbox like `supply@dejoeocean.com` is created through your domain registrar / email host (such as Zoho Mail Free, Cloudflare Email Routing forwarding to `dejoeocean@yahoo.com`, Namecheap Private Email, or Google Workspace) once `dejoeocean.com` is purchased. The website is already pre-wired to display and CC `supply@dejoeocean.com` alongside `dejoeocean@yahoo.com`.
