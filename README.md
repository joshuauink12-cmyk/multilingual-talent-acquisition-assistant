# Multilingual Talent Acquisition Assistant

**v1.0.0** · React · TypeScript · Vite

A browser-based composer for recruiters writing to candidates in English, Spanish and Brazilian Portuguese. Choose a hiring stage and tone, personalize the message, then edit and copy the result into your preferred email client.

![Message settings and live preview with fictional sample data](docs/composer.png)

[Spanish interview invitation](docs/spanish.png) · [Brazilian Portuguese on mobile](docs/mobile.png) · [Download v1.0.0](https://github.com/joshuauink12-cmyk/multilingual-talent-acquisition-assistant/releases/tag/v1.0.0)

## Candidate experience

This portfolio project brings together psychology, multilingual communication and talent acquisition. It demonstrates how small writing decisions affect the candidate experience. Interview invitations ask about availability, follow-ups acknowledge uncertainty and rejection messages communicate a decision without speculating about a candidate’s abilities.

Each of the six stages has nine combinations of language and tone, for **54 hand-written drafts**.

| Stage | Purpose |
| --- | --- |
| Candidate outreach | Invite a conversation about the role and the candidate’s goals |
| Interview invitation | Explain the meeting and ask about availability |
| Interview follow-up | Thank the candidate and clarify how updates will arrive |
| Rejection email | Communicate the decision respectfully |
| Job offer | Introduce the offer and arrange a discussion about terms |
| Application acknowledgement | Confirm receipt and describe the review process |

## Try the composer

1. Choose a message type and a formal, neutral or casual tone. The interface stays in English while the subject and body change language.
2. Replace the fictional candidate, company, job title and sender. Each field accepts up to 250 characters. Blank values appear as localized placeholders in square brackets. Fill them in before copying or downloading.
3. Add optional details such as an interview time with a time zone. User-entered content is preserved in its original language.
4. Edit the subject and body directly. Changing settings after editing prompts you before replacing your work. Restore template keeps your settings. Reset restores the sample.
5. Copy or download the subject and body together as plain text. If clipboard access is blocked, the text is selected for manual copying.

Review every draft before sending. Check regional forms of address, company articles, job titles and any bracketed fields. Spanish uses *usted* in formal messages and *tú* in conversational ones. Brazilian Portuguese uses *você* and varies phrasing and greetings. Offer messages are introductions and require separately approved terms.

## Local development

Use Node.js 24 LTS and npm. From the project root run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. No credentials, environment variables or backend services are required.

## Verification

```sh
npx playwright install chromium
npm test
npm audit
```

On Linux, use `npx playwright install --with-deps chromium` if system libraries are missing. To use an existing local browser, run `CHROMIUM_PATH=/usr/bin/chromium npm test` with the appropriate path.

The test command type-checks the code, builds the production bundle, runs 57 Vitest checks and starts a temporary Vite preview on port 4173 for 14 Playwright tests. Coverage includes all 54 combinations, multilingual characters, placeholders, edit protection, reset, clipboard fallback, file downloads, keyboard controls, an axe accessibility scan, network and storage behavior, and layouts from 320 to 1366 pixels.

Automated browser checks use Chromium. For release review, also navigate with a screen reader, check zoom at 200%, review local usage with native speakers and try the clipboard flow in Safari and Firefox.

## Deploy on Vercel

[Deploy with Vercel](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2Fjoshuauink12-cmyk%2Fmultilingual-talent-acquisition-assistant)

1. Sign in at [Vercel](https://vercel.com/new) and import `joshuauink12-cmyk/multilingual-talent-acquisition-assistant`. For deployments from the original repository, select it under **Import Git Repository**.
2. Select the `main` branch, leave the root at `./` and use Node.js 24.x. The included [Vercel configuration](vercel.json) specifies Vite, `npm ci`, `npm run build` and `dist`. No environment variables are needed.
3. Click **Deploy**. Under **Settings → Deployment Protection**, ensure Vercel Authentication and password protection exclude the production domain. Standard Protection allows public access through production domains while protecting preview URLs.
4. Copy the production domain from **Settings → Domains**. Open it in a signed-out private window. Confirm the composer loads without a login, select Português and try copying a message over HTTPS.

Run `npm run build` followed by `npm run preview` to inspect the static build locally. Assets use relative paths. The application has a single route and needs no rewrite rules.

## Architecture and privacy

- `src/templates.ts` defines the typed catalogue, localized defaults and pure message generator. Add stages to the type list and supply a subject and three bodies in each language.
- `src/main.tsx` contains the form, editor, dialogs and export actions. Keep the stage icon list in sync with the stage order.
- `src/style.css` provides responsive layouts and focus styles. Native radio groups support arrow keys. The editor declares the selected language for assistive technology.
- `tests/` contains the template and browser suites.

The app keeps drafts in React memory. It has no accounts, analytics, database, external AI calls or email delivery. Fonts and icons are bundled locally. Reloading clears app state. Hosting providers may log page requests. Clipboard contents and downloaded files are managed by the device and may persist after the tab closes.

Third-party notices for React, Lucide, flag-icons, DM Sans and Lora are included in [the notices file](public/THIRD-PARTY-NOTICES.txt).
