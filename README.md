# Dr Neeilratan Dental Clinic — Static Elementor-ready prototype

## Files
- `index.html` — complete home page with doctor, services, technology, reviews, hours, map and calls to action.
- `services.html`, `technology.html`, `about.html`, `gallery.html`, `contact.html`, `book-appointment.html` — separate URLs for the multi-page structure.
- `custom.css` — named component classes and all non-Tailwind styling.
- `script.js` — mobile menu, smooth anchor scrolling, detail-page scrollspy, review controls, reveal animation and appointment enquiry validation.

## Design system
The palette and component system are documented at the top of `custom.css` and in `DESIGN_SYSTEM.md`.

## Elementor conversion notes
HTML comments mark intended Elementor Sections, Columns, Inner Sections, and native Widgets. The contact form is intentionally static HTML inside a block labelled `EL:WIDGET:Text Editor`, matching the requested exception.

## Google Sheets appointment enquiries
The contact form can submit appointment enquiries to a Google Sheet through the bound Apps Script in `google-apps-script/Code.gs`.

1. Create a Google Sheet for clinic enquiries and open **Extensions → Apps Script** from that sheet.
2. Replace the contents of `Code.gs` with the contents of `google-apps-script/Code.gs`, save, and deploy it as a **Web app**. Set **Execute as** to your account and **Who has access** to **Anyone** so the public website can submit the form. The script creates an `Appointment Enquiries` tab if it does not exist.
3. Copy the deployed Web app URL ending in `/exec` into the contact form's `data-endpoint` attribute in `contact.html`.
4. Submit a test enquiry and confirm that it appears in the sheet. Keep the spreadsheet private and share it only with staff who need access.

The public Web app URL is an endpoint, not a secret. The script validates fields, checks a honeypot, requires consent, and limits spreadsheet formula injection, but a public form can still receive spam. Add a privacy notice and clinic-approved retention policy before launch. The form instructs patients not to include sensitive medical information; do not use this lightweight setup for clinical records.

## Photography
Stock photographs elsewhere on the site are placeholders hotlinked from Unsplash. Replace the gallery images and doctor portrait with real images of Dr Neeilratan Chauhan's clinic before launch. Technology images are original locally stored vector illustrations, not photographs of the clinic's actual machines.

The original illustrations are used consistently in both the home technology cards and the technology detail page. Replace them with photographs of the clinic's actual machines when those are available.

## Responsive behavior

The stylesheet includes dedicated breakpoints for wide tablets, tablets, small tablets, mobile, compact mobile, and extra-small screens. The header switches to an accessible mobile menu, multi-column grids collapse progressively, detail-page side menus become horizontally scrollable, forms avoid iOS input zoom, maps and media resize fluidly, and CTA buttons become full-width where needed.
