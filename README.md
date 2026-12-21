# ESINAKO Business Solutions — Company Profile

Static multi-page company profile website for **ESINAKO Business Solutions**, built with pure HTML, CSS and vanilla JavaScript. No frameworks, no build step, no backend or business logic.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Hero, proof strip, seven service areas, partner feature, process, credentials preview, FAQ preview and CTA |
| Services | `services.html` | Seven service categories, full service disclosures and Guardian Angel Studios digital services |
| Partner | `partner.html` | Guardian Angel Studios reseller partnership, ten digital services and enquiry process |
| About | `overview.html` | Company overview, vision, mission, values, who we serve and approach |
| Credentials | `standards.html` | Service standards, regulatory boundaries, fees, credentials placeholders and due-diligence checklist |
| Contact | `contact.html` | Placeholder contact details, demo WhatsApp action, demo enquiry form, upload and payment placeholders |
| FAQs | `faq.html` | Common questions about services, digital delivery, fees and compliance administration |
| Privacy Policy | `privacy.html` | Draft policy placeholder for legal review |
| Terms & Conditions | `terms.html` | Draft terms placeholder for legal review |

Legacy redirects: `support.html` → `services.html`, `clients.html` → `overview.html`.

## Structure

```
.
├── index.html
├── services.html
├── partner.html
├── overview.html
├── standards.html
├── contact.html
├── faq.html
├── privacy.html
├── terms.html
├── support.html
├── clients.html
├── css/styles.css
├── js/main.js
├── assets/img/
├── render.yaml
└── Esnako_Business_Solutions_Company_Profile.pdf
```

## Design

Minimal, rule-based layout using the ESINAKO brand palette:

- Ink `#2B073B`, purple `#4A0A68`, cyan `#08A3E5`, accessible cyan text `#006C93`
- White `#FFFFFF`, lavender `#F4ECF9`, cyan tint `#E6F6FD` and paper `#FBF8FD`
- Helvetica Neue / Helvetica / Arial typography with light display headings
- Flat colour blocks, square corners, top rules and borders instead of shadows or gradients
- Responsive 12-column grid, mobile navigation and fixed mobile quick-action bar
- WCAG-oriented contrast, visible focus states, `prefers-reduced-motion` support and accessible menus/forms

## JavaScript

`js/main.js` handles frontend preview behaviour only:

- Mobile navigation toggle with `aria-expanded`, Escape-to-close and breakpoint reset
- Query-parameter preselection of service and enquiry type on `contact.html`
- Demo form validation and status messages; nothing is sent, uploaded or stored
- Demo WhatsApp/feedback buttons and visible placeholder notices; no network calls

## Local preview

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to Render

The site is configured as a **Static Site** (no build step):

- **Build Command:** leave blank
- **Publish Directory:** `.`
- Blueprint alternative: `render.yaml` (`runtime: static`, `staticPublishPath: ./`)

## Notes

This is a frontend development preview. Contact details, registration numbers, B-BBEE status, CSD details, approved portfolio content, client testimonials, Guardian Angel Studios branding and legal wording are intentional placeholders. Replace them only with approved information before external distribution.
