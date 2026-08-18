<p align="center">
  <img src="docs/dmforge-banner.svg" alt="DMForge — focused outreach drafts without empty hype" width="100%">
</p>

<p align="center">
  <a href="https://github.com/ReedStel/DMFORGE/actions/workflows/ci.yml"><img src="https://github.com/ReedStel/DMFORGE/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/OpenAI-Responses_API-174f45?logo=openai&logoColor=white" alt="OpenAI Responses API">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-source--available-e7674f" alt="Source-available licence"></a>
</p>

DMForge turns a specific offer, audience, and tone into one concise first-draft outreach message.
It is deliberately narrow: no lead scraping, bulk sending, contact storage, or automated outreach.
The user stays responsible for reviewing and editing every draft.

## What is working

- responsive, accessible message-brief interface with a useful example
- server-only OpenAI API access; the browser never receives the API key
- OpenAI Responses API with a configurable model
- strict field allowlist, whitespace normalization, length limits, and request-size guard
- safe error responses that do not expose provider output or stack traces
- copy-to-clipboard result flow and visible error/status feedback
- unit tests, linting, production build verification, and GitHub Actions

## Run locally

Requires Node.js 20.9 or newer and an OpenAI API project with access to your configured model.

~~~bash
npm ci
cp .env.example .env.local
npm run dev
~~~

Replace the placeholder in .env.local with your own key. Never commit that file and never prefix
the secret with NEXT_PUBLIC_. Open http://localhost:3000.

## Verify

~~~bash
npm run check
~~~

The check runs ESLint, the validation tests, and an optimized Next.js build.

## Request path

~~~mermaid
flowchart LR
    A["Bounded brief"] --> B["Next.js route"]
    B --> C["Validation"]
    C --> D["OpenAI Responses API"]
    D --> E["One editable draft"]
~~~

Only the offer, audience, and selected tone are sent for generation. Do not enter credentials,
private customer data, regulated information, or anything you would not send to the configured API
provider. See [SECURITY.md](SECURITY.md) for the current boundary.

## Deliberate limits

- DMForge does not send messages or connect to social platforms.
- It has no lead database, browser extension, tracking, or contact enrichment.
- The repository does not implement multi-tenant authentication or durable rate limiting.
- Generated text can be wrong or inappropriate and must be reviewed before use.

Those limits keep the project reviewable and reduce its abuse surface. Authentication, deployment
rate controls, and a documented retention policy are prerequisites for a public hosted version.

## Licence

DMForge is public and source-available, but it is not open-source software under an OSI-approved
license. You may view, download, compile, and run an unmodified copy for personal, educational, or
non-commercial evaluation. Modification, redistribution, rebranding, commercial use, and resale
require written permission. See [LICENSE](LICENSE).
