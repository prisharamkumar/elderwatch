# ElderWatch
### A caring voice, every day.

ElderWatch is a voice-first companion concept designed around the everyday needs of older adults in India. It aims to make routine support, friendly conversation and family connection feel approachable without asking someone to learn a complicated app.

## What this prototype demonstrates

- A large, clear voice-first interaction using the browser Speech Recognition API where supported.
- Spoken responses using browser speech synthesis, with visible text as a fallback.
- Language selection for English, Tamil and Hindi.
- A gentle emotional check-in with supportive, non-diagnostic responses.
- Editable reminder completion and a simple daily progress indicator.
- A family-care preview with a user-controlled sharing preference.
- Everyday help prompts for groceries, rides and contacting family.
- Responsive layout, keyboard focus states and reduced-motion support.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Run with Docker

```bash
docker compose up --build
```

Then open http://localhost:3000. Docker builds a static production bundle and serves it with Nginx; the container runs read-only with dropped Linux capabilities and basic security headers. The application starts without API keys or a .env file.

## Automated checks

```bash
npm test
npm run build
```

The Node built-in test suite covers the response-routing logic, multilingual keyword handling, safe medication wording and honest booking boundaries. GitHub Actions runs the tests and production build on pushes and pull requests.

## Important prototype boundaries

This is a front-end prototype. It uses browser speech capabilities and local in-memory state. It does not connect to a real AI model, database, family messaging service, emergency service, pharmacy, transport provider or grocery service. Family names and reminder examples are demonstration content. The check-in does not diagnose distress, and no alert is sent to anyone. A help prompt does not place a booking or order.

A production version would require explicit informed consent, secure authentication and storage, verified contact workflows, reliable multilingual speech services, human escalation procedures, accessibility testing with older adults and clear failure states. ElderWatch is intended to support—not replace—family, caregivers or medical professionals.

## Design direction

Warm ivory surfaces, muted botanical greens, gentle terracotta accents and high-contrast text create a familiar, calm interface. Large touch targets, plain language and a responsive layout are intended to reduce friction for older users.

## License

MIT. See [LICENSE](LICENSE).
