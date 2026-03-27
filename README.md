# Lebanon Relief Intake Site

Minimal public intake page for private outreach connected to the Lebanon relief operating workflow.

## Why This Version Exists

- It creates a real shareable URL immediately.
- It avoids standing up a rushed backend for sensitive personal data.
- It keeps the first contact low-friction and private.

## How It Works

1. Applicant fills the form.
2. The page generates a structured intake summary locally in the browser.
3. Applicant copies that summary back into the same private Reddit DM or other private channel where they received the link.
4. Ops transfers the summary into the internal intake template and starts screening.

## Referral Tracking

Add a `source` query parameter when sending the link so the packet carries outreach provenance.

Example:

`https://aiouy.github.io/lebanon-relief-intake/?source=darcksx-housing`

## Deployment

The site is designed for GitHub Pages from the repo root.
