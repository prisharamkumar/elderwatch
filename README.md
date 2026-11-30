# ElderWatch
### A caring voice, every day.

ElderWatch is a voice-first companion prototype for older adults in India, designed to make everyday conversation, routine prompts and reaching trusted people feel simpler.

## What works in this prototype

- Tap-to-start browser speech recognition where supported; the user can stop listening.
- Spoken responses through browser speech synthesis, with readable text and a typed-message fallback.
- English, Tamil and Hindi interface and speech-recognition locale selection.
- Emotional check-in with supportive, non-diagnostic language.
- Rule-based handling for urgent-risk phrases, with precautionary guidance and an explicit statement that this demo cannot assess or escalate emergencies.
- Reminder completion toggles and a progress indicator.
- Demo family-contact preview and a local-only sharing preference.
- Grocery, ride and family-contact prompts that clearly state no external action is performed.
- Responsive layout, keyboard focus styling, screen-reader announcements and reduced-motion support.
- Voice error handling for denied permissions, missing microphones, no speech, network/service errors and unsupported browsers.

## Run locally

Requirements: Node.js 20 or later and npm.

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000.

## Run with Docker

\`\`\`bash
docker compose up --build
\`\`\`

Then open http://localhost:3000. Docker builds the static production bundle and serves it with Nginx. The container uses a read-only root filesystem, drops Linux capabilities except the one needed to bind the HTTP port, and applies basic security headers. The app starts without API keys or a .env file.

## Automated checks

\`\`\`bash
npm test
npm run build
\`\`\`

The Node test suite covers empty input, emotional distress, urgent-risk language, physical danger wording, medication boundaries, honest service-request boundaries, Tamil/Hindi phrases, family-contact requests and neutral fallback. GitHub Actions runs tests, a production build and a Docker image build on pushes and pull requests.

## Voice and failure strategy

The prototype uses the browser Speech Recognition and Speech Synthesis APIs. Availability, supported languages, accent recognition and audio processing vary by browser, operating system and network. If recognition is unsupported, denied or unavailable, the user can type and read the response. If speech output is unavailable, the response remains visible. A production deployment should evaluate a dedicated multilingual speech provider, latency, consent, data residency, accent performance and per-minute pricing before selecting a vendor.

## Safety, privacy and prototype boundaries

This is a front-end prototype. It uses rule-based responses and in-memory UI state; it does not connect to a hosted AI model, database, authentication provider, family messaging service, emergency service, pharmacy, transport provider or grocery service. Names shown in the care-circle panel are demo placeholders. The sharing switch is a local interaction only. No family alert, phone call, order, booking or service request is sent. Browser speech services may process audio according to the browser/provider's own terms; the interface starts recognition only after the user taps the microphone.

Keyword matching is not reliable emergency detection and cannot determine a person's safety. The emergency response is a precautionary phrase route, not monitoring, diagnosis or a guaranteed escalation system. If there is immediate danger in India, the prototype advises calling 112 or asking a nearby person for help. ElderWatch must not replace emergency services, family, caregivers or medical professionals.

A production version would need informed and revocable consent, secure authentication and encrypted storage, audited access controls, robust multilingual speech services, tested human escalation, verified contact ownership, uptime monitoring, accessibility testing with older adults and clear incident-response procedures.

## Product direction

The prototype now separates deterministic specialist rule modules for emotional safety, health routines, care coordination, family connection and general voice conversation behind one voice-facing orchestrator. They are not autonomous LLM agents: they have no independent model calls, memory, tools or external actions. This modular boundary makes it possible to replace each rule module with a separately permissioned agent in a production system.

## License

MIT. See [LICENSE](LICENSE).
