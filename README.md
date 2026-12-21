# Esnako Business Solutions — Company Profile

Static multi-page company profile website for **Esnako Business Solutions**, built with pure HTML, CSS and vanilla JavaScript. No frameworks, no build step, no backend or business logic.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Hero, service-area links, contact details strip |
| Overview | `overview.html` | Company overview, vision, mission, values |
| Services | `services.html` | Service portfolio: company registration, business documents, compliance administration |
| Support | `support.html` | SME bookkeeping, marketing & graphic design, internet café & administrative services |
| Partner | `partner.html` | Guardian Angel Studios reseller partnership and digital services |
| Clients | `clients.html` | Who we serve and value proposition |
| Standards | `standards.html` | Service commitment, regulatory boundaries, fees, tender checklist |
| Contact | `contact.html` | Call to action and contact details |

## Structure

```
.
├── index.html
├── overview.html
├── services.html
├── support.html
├── partner.html
├── clients.html
├── standards.html
├── contact.html
├── css/styles.css
├── js/main.js
├── assets/img/
├── render.yaml
└── Esnako_Business_Solutions_Company_Profile.pdf
```

## Design

Minimalist Swiss International Style applied with the colours from the source company profile PDF:

- Navy ink `#10243A`, white `#FFFFFF`, blue-tinted paper `#F2F5F8`
- Slate secondary text `#526579`, blue accent `#245B80`
- Gold `#C99A3B` for accent rules and hover borders only (never text)
- Helvetica Neue / Helvetica / Arial typography
- 12-column grid, 2px top rules instead of card borders, 1px section dividers
- No shadows or gradients; 200ms colour-only hover transitions
- WCAG AA contrast, visible focus states, `prefers-reduced-motion` support, accessible mobile menu

## JavaScript

`js/main.js` only handles the mobile navigation menu:

- Toggle open/close with `aria-expanded` and `aria-label`
- Close on link click, `Escape` (returns focus to the button), or desktop breakpoint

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

Contact details are intentional placeholders from the source document (`[Insert contact number]`, `[Insert business email]`, etc.). Before external distribution, replace the bracketed placeholders and add the approved Esnako logo, registration details and any verified company credentials.
