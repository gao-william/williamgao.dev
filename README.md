# William Gao — Cybersecurity Portfolio

A recruiter-first cybersecurity portfolio using static HTML, CSS and JavaScript. Preserve the original restrained visual design: typography, whitespace, simple links and technical evidence rather than marketing layouts.

## Pages
- Home: short introduction, career focus, selected work, education and contact links.
- Experience: professional accomplishments and internship projects.
- Projects: professional, independent and academic work, with eleven detailed case studies.
- Resume: `assets/William-Gao-Resume.pdf`.
- About: supplementary background.

## Editorial standard
- Lead with what William designed, administered, validated or improved. Quantify only documented outcomes.
- Keep overview pages short; put technical decisions, screenshots, security controls, and measured results in project details.
- Use the relevant project repositories and branches, including demo branches, as evidence.
- Keep team attribution accurate. Avoid incidental team-size wording and unnecessary disclaimers, but do not claim unverified production deployment, model training or outcomes.
- Only publish approved, sanitized materials. Preview branches in this public repository are also public. Never publish raw internal SharePoint or email screenshots, and verify authorization for employer branding. Application screenshots must use synthetic data; never copy private source code, credentials, company/customer records or real HR documents to this public repository. Obtain any necessary employer approval for branded screenshots.
- Keep resume and site facts aligned; verify the resume PDF before replacing it. Use the agreed fixed internship term (September 2026–January 2027), describe accomplished work in past tense, and retain professional positions in Experience rather than making a temporary employer part of the homepage identity.

## Maintenance and preview
- Keep changes on the preview branch and review the Cloudflare preview before merging into main. Preserve recovery branches.
- Check all local links, image paths, section anchors, alt text, mobile navigation, light/dark themes and PDF availability before approval. Static checks are not a substitute for desktop/mobile browser testing.
- Update project index and the pagination array in `script.js` together.
- For a local preview, extract the entire repository and run `python -m http.server 8000` from its root; open http://localhost:8000.
- Cloudflare Workers serves the static site using `wrangler.jsonc`; `.assetsignore` limits the published assets.

Editorial rule: Lead with the problem, individual contribution and verified outcome in plain English. Explain technical terms through the decisions they support. Keep detailed architecture and testing accessible in optional sections; avoid keyword dumping, duplicate metrics and promotional claims. Preserve original project evidence and distinguish real internal use from server deployment.

Evidence selection: use authentic synthetic-data demo screens for application case studies and actual cropped/redacted workflow evidence for project intake. A screenshot must demonstrate the neighboring claim, not merely add decoration. Use optional detail sections for alternate views and supporting validation; do not repeat light/dark captures of the same feature. Label supplied coursework diagrams as supplied scenario evidence. Leave outdated firewall screenshots and known defective demo views unreferenced. Preserve original source repositories and recovery branches.
