# Chrisore Microfinance Bank website

A static, multi-page website. No build step and no dependencies.

## Run it
Open the folder in VS Code and open `index.html` in a browser, or install the "Live Server" extension and click "Go Live".

## Files
- `index.html`, `personal.html`, `business.html`, `digital.html`, `calculators.html`, `about.html`, `help.html`, `security.html`, `apply.html`, `privacy.html`
- `css/styles.css` shared styles (colours and fonts are variables at the top)
- `js/config.js` **edit this first**: contact details, licence numbers, rates, limits, product copy and testimonials
- `js/main.js` header, footer, sliders, calculators, FAQ search and forms
- `assets/logo.svg`

## Before launch
1. Fill every `[square bracket]` placeholder in `js/config.js` (phone, email, address, CBN licence, RC number, USSD code).
2. Replace the illustrative rates, limits and fees with Chrisore's approved terms.
3. Replace the sample testimonials with real, permitted customer stories (or delete the section).
4. Connect the forms: search `main.js` for "Connect your backend here" (contact and apply forms). They do not send data yet.
5. Add real app store links, the internet banking portal link and social links.
6. Complete the About page (story, leadership, timeline) and have legal write the privacy policy.
7. Confirm the licence and deposit-insurance wording with compliance before publishing.

Fonts (Sora, Manrope) load from Google Fonts; the site falls back to system fonts offline.
