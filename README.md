# LegalEase — HybridDoc Brief

**Offline-first, zero-leakage contract, privacy-policy, and technical document risk analyzer powered by **Gemini Nano + Gemini 3.5 Flash-Lite** via Firebase AI Logic Hybrid Inference (`InferenceMode.PREFER_ON_DEVICE` & `ONLY_ON_DEVICE`) and Firebase App Check.**

Offline-first, zero-leakage contract and privacy-policy analyzer powered by on-device Gemini Nano and Cloud Gemini — delivered as an installable Web app and Chrome Extension.

## Why LegalEase?

Legal reviewers, founders, and engineers routinely paste sensitive MSAs, NDAs, DPAs, and vendor policies into cloud LLMs—exposing emails, SSNs, EINs, payment cards, IBANs, IP addresses, JWTs, AWS keys, and live API secrets.

LegalEase eliminates raw data egress with a **four-stage zero-leakage hybrid pipeline** and **Proof of Privacy** verification:

1. **Stage 0 — Deterministic Local PII Vault (0 bytes leave browser):** Masks `API_SECRET`, `AWS_KEY`, `JWT`, `SSN`, `EIN`, Luhn-validated `CARD`, `IBAN`, `EMAIL`, `PHONE`, `IPV4`, `ADDRESS`, and user-defined **Custom Confidential Terms** (`CUSTOM`) in browser memory before any prompt is built.
2. **Stage 0.5 — Optional On-Device Semantic PII Scrub (`InferenceMode.ONLY_ON_DEVICE`):** Runs strictly on-device via Chrome Gemini Nano to mask unstructured `PERSON`, `ORG`, and `CODENAME` entities locally without ever touching a cloud endpoint.
3. **Stage 1 — On-Device First Triage (`InferenceMode.PREFER_ON_DEVICE`):** Uses `firebase/ai` (`generateContentStream()`, `AbortController`, and `countTokens()` chunking with map-reduce merge) to extract risky clauses, severity ratings, and redline counter-proposals on-device via Chrome Gemini Nano, falling back cleanly to Cloud Gemini (`gemini-3.5-flash-lite`) or the offline deterministic heuristic analyzer.
4. **Stage 2 — App Check-Guarded Cloud Escalation & Interactive Negotiation (PII-Redacted Only):** Escalates only the **PII-redacted** document to Cloud Gemini (`gemini-3.5-flash-lite`) via `GoogleAIBackend` (protected by **Firebase App Check**) for cross-clause contradiction synthesis, a live **Stage 1 vs. Stage 2 Delta** breakdown, and per-clause multi-turn `startChat()` negotiation. Automatically blocked in `ONLY_ON_DEVICE` or offline mode.

## Key Capabilities

- **Hybrid AI Routing & Large-Document Handling (48k / 3.5M):** Routes **Gemini Nano + Gemini 3.5 Flash-Lite** with automatic `countTokens()` chunked map-reduce triage for 48k-token on-device budgets and up to 3.5M-character cloud context handling.
- **Local Document & Multimodal Ingestion:** Client-side `.pdf` extraction (bundled local `pdfjs-dist` worker), `.docx` parsing (`mammoth`), `.txt`/`.md`, and scanned image attachments (`.png`, `.jpg`, `.webp`) processed in-browser with zero upload to a backend server.
- **Final Review Word-Level Redlines & Split-Button Export:** Severity distribution bar with clickable filter pills (`All`, `Critical`, `High`, `Medium`, `Low`), Accept/Reject/Edit redline controls per clause, word-level redlines with edit navigation, live compiled **Contract Diff View**, optional browser-only **Local Vault Restore** for final export, and a split-button export menu (Markdown, Print/PDF, and signed PDF).
- **PDF Auto-Signing & Field Detection:** Client-side PDF signature placement with automatic signature/date/initial field detection, party selection, auto-crop, zoom/pan controls, `+` field creation mode, and direct signed PDF export.
- **Private Profile (PIN / Passkey & Web↔Extension Sync):** Encrypted local profile protected by PIN or WebAuthn Passkey that syncs seamlessly between the Web App and the Chrome Extension.
- **Proof of Privacy & Affected-Pages Crop:** Live inspection of exactly what stayed on-device versus what redacted payload was sent to Cloud Gemini, with deterministic PII masking counts, affected-pages crop previews, and App Check status.
- **Live Hybrid Telemetry & Diagnostics:** Combined Stage 1 + Stage 2 latency (`ms`) and token telemetry with per-stage breakdown, live `ON-DEVICE` / `CLOUD FALLBACK` / `CLOUD ESCALATION` / `LOCAL HEURISTIC` badges, Firebase App Check token verification, Next.js-style bottom-left error toast notifications, and an inline 30-second **Enable Gemini Nano** guide with one-click flag copy and live **Re-probe Nano** (no reload required).
- **Offline-First PWA & Redacted Local History:** Installable Web App (`public/manifest.webmanifest`, `public/sw.js`) that reloads offline in airplane mode, paired with IndexedDB scan history storing only PII-redacted payloads (zero raw secrets persisted to disk).
- **Chrome Side-Panel Extension (Companion / Draft / Explain / History / `Alt+L`):** Manifest V3 extension sharing `src/lib/*` with four modes—**Companion** (audit live Terms of Service or Privacy Policy tabs), **Draft** (context-aware drafting), **Explain** (plain-English clause breakdown), and **History** (synced local scan history)—plus `Alt+L` quick-launch shortcut.

## Architecture

```mermaid
flowchart LR
    Doc["Raw PDF / DOCX / Text / Image"] --> Stage0["Stage 0: Deterministic Local PII Vault (Luhn, AWS, JWT, EIN, Custom)"]
    Stage0 --> Stage05["Stage 0.5: On-Device Semantic PII (ONLY_ON_DEVICE: PERSON/ORG/CODENAME)"]
    Stage05 -->|"[EMAIL_1], [AWS_KEY_1], [CUSTOM_1]"| Router["Firebase AI Logic Hybrid Router (Streaming + Chunking)"]
    Router -->|"InferenceMode.PREFER_ON_DEVICE"| NanoCheck{"Chrome Gemini Nano Ready?"}
    NanoCheck -->|"Yes (Zero Cloud)"| Nano["On-Device Gemini Nano"]
    NanoCheck -->|"No / Fallback"| CloudGate["Firebase App Check Gate"]
    CloudGate -->|"ReCaptchaEnterprise / V3 / Debug"| Cloud["Cloud Gemini (gemini-3.5-flash-lite)"]
    Nano --> Stage1["Stage 1 Risk Brief + Severity Filter + Telemetry"]
    Cloud --> Stage1
    Stage1 -->|"Online + Not Air-Gapped"| Stage2["Stage 2: Redacted Cloud Escalation + S1/S2 Delta + startChat() Negotiation"]
    Stage2 --> Export["Final Review Redlines + PDF Auto-Signing + Split-Button Export + Proof of Privacy"]
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase Environment Variables

Copy `.env.example` to `.env` (never commit `.env` or real keys):

```bash
cp .env.example .env
```

Fill in your Firebase Web App config from **Firebase Console -> Project Settings -> Your apps** and enable **Firebase AI Logic** (Gemini Developer API):

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_CLOUD_MODEL=gemini-3.5-flash-lite`
- `VITE_APPCHECK_PROVIDER=recaptcha-enterprise` (or `recaptcha-v3`)
- `VITE_APPCHECK_RECAPTCHA_SITE_KEY`

> **No `.env` yet?** LegalEase runs out-of-the-box in clearly labeled **Sandbox Mode** using the local deterministic PII vault and analyzer so you can inspect the full hybrid state machine with zero cloud quota spent.

### 3. Enable Chrome Gemini Nano (On-Device Prompt API)

To run Stage 0.5 and Stage 1 100% on-device in Chrome 138+ (Desktop):

1. Open `chrome://flags/#optimization-guide-on-device-model` -> set to **Enabled BypassPerfRequirement**.
2. Open `chrome://flags/#prompt-api-for-gemini-nano` -> set to **Enabled**.
3. Relaunch Chrome and check `chrome://components` -> **Optimization Guide On Device Model** (or click **Enable Gemini Nano** / **Re-probe Nano** / **Warm Up Nano** directly inside LegalEase's Telemetry Bar).

### 4. Run Locally, Test, and Build

```bash
npm run dev              # Start Vite dev server
npm run typecheck        # Strict TypeScript check (tsc --noEmit)
npm test                 # Run offline Vitest suite (0 network calls)
npm run build            # Production PWA build (dist/)
npm run build:extension  # Chrome Side-Panel Extension build (dist-extension/)
```

## Chrome Extension Installation Guide

You can install the LegalEase Chrome Side-Panel Extension either from a pre-built release archive (`legalease-extension.zip`) or by building `dist-extension/` locally:

1. **Get the extension files:**
   - **Option A (Release Zip):** Download `legalease-extension.zip` from the GitHub Release and extract it to a local folder.
   - **Option B (Build from Source):** Run `npm run build:extension` to generate `dist-extension/`.
2. **Open Extensions:** Navigate to `chrome://extensions` in Google Chrome.
3. **Enable Developer Mode:** Toggle **Developer mode** ON in the top-right corner.
4. **Load Unpacked:** Click **Load unpacked** and select the extracted folder (or `dist-extension/`).
5. **Pin & Use:** Pin the **LegalEase** icon in your Chrome toolbar, open any Terms of Service, Privacy Policy, or contract page, and click the icon to launch the Side Panel (**Companion**, **Draft**, **Explain**, and **History**).

## Verified Firebase SDK Integration (`firebase@^13.4.0`)

- `firebase/app`: `initializeApp`, `getApps`, `getApp`
- `firebase/app-check`: `initializeAppCheck`, `ReCaptchaEnterpriseProvider`, `ReCaptchaV3Provider`, `getToken`
- `firebase/ai`: `getAI`, `GoogleAIBackend`, `getGenerativeModel`, `InferenceMode`, `InferenceSource`, `Schema` (`generateContentStream`, `countTokens`, `startChat`, `initializeDeviceModel`)

## License

Apache License 2.0 — see [LICENSE](LICENSE).
