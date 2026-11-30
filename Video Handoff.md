# LegalEase — Submission Video Checklist & Handoff

> **Copy-Paste Prompt for New Video Production Session:**
> ```text
> Read `Video Handoff.md` and `Submission Guide.md` first.
> We are recording and producing the <= 3-minute Devpost submission video for LegalEase (#BuildHybridAI 2026).
> Use the live production app at https://legalease.nuelbuilds.dev and the Chrome Extension release at https://github.com/Adeolu5678/LegalEase/releases/tag/v1.0.0.
> Follow the feature checklist and timestamped demo flow below so every hybrid AI, privacy, PDF signing, and Chrome Extension callout is captured cleanly.
> ```

---

## 1. Live Submission Links

- **Web App:** https://legalease.nuelbuilds.dev
- **GitHub Repo:** https://github.com/Adeolu5678/LegalEase
- **GitHub Release (`v1.0.0` + `legalease-extension.zip`):** https://github.com/Adeolu5678/LegalEase/releases/tag/v1.0.0
- **Hackathon:** `#BuildHybridAI 2026` (Google Firebase) — https://firebasehybridaihackathon.devpost.com/
- **Track:** Web / Chrome (`<= 3 min` public/unlisted YouTube video required)

---

## 2. Complete Feature Checklist (Sessions 1 & 2)

Every feature below was implemented across the previous session (`e1b2f0ef-e39b-47b7-8934-79d3701f7cf7`) and this session (`05b89f0e-427b-43d2-9c13-3b86d84a8988`). Check off each item as it is captured on screen.

### A. Hybrid AI Routing & On-Device First
- [ ] **Gemini Nano On-Device First (`prefer_on_device`):** Uses `InferenceMode.PREFER_ON_DEVICE` with `generateContentStream()`, `AbortController` cancel, and `countTokens()` chunking. Shows `ON-DEVICE` emerald badge when Chrome Gemini Nano is active (or inline 30s **Enable Gemini Nano** guide + live **Re-probe Nano** + `CLOUD FALLBACK` badge).
- [ ] **Automatic Routing to `Gemini 3.5 Flash-Lite` for `>48k`-Char Documents:** Long contracts exceeding 48,000 characters automatically route to `Gemini 3.5 Flash-Lite` for full-context synthesis without choking on-device context limits.
- [ ] **Air-Gap Mode (`ONLY_ON_DEVICE`):** Strict on-device execution that blocks Stage 2 cloud escalation with zero network requests.
- [ ] **Stage 2 App Check-Guarded Cloud Escalation & Hybrid Delta Panel:** Sends only PII-redacted text to Cloud Gemini via `GoogleAIBackend` (protected by Firebase App Check), surfacing new clauses, severity upgrades, and cross-clause contradictions in the **Stage 1 vs. Stage 2 Delta** panel.
- [ ] **Combined Telemetry Bar:** Live Stage 1 + Stage 2 latency/token telemetry, route badges, and App Check status.

### B. Zero-Leakage Privacy & Proof of Privacy
- [ ] **PII Redaction Before Cloud (Stage 0 Deterministic Vault):** Masks 12 deterministic categories (`API_SECRET`, `AWS_KEY`, `JWT`, `SSN`, `EIN`, Luhn-validated `CARD`, `IBAN`, `EMAIL`, `PHONE`, `IPV4`, `ADDRESS`) plus user-defined **Custom Confidential Terms** in-browser before any prompt leaves the device.
- [ ] **Stage 0.5 On-Device Semantic PII Scrub (`ONLY_ON_DEVICE`):** Optional local Gemini Nano pass to mask unstructured `PERSON`, `ORG`, and `CODENAME` entities.
- [ ] **Proof of Privacy Affected-Pages Crop:** Visual proof showing the exact affected pages cropped/highlighted with redacted vs. original PII boundaries so judges can verify zero raw PII egress.

### C. Contract Review, Redlines & PDF Auto-Signing
- [ ] **Client-Side Document Ingestion:** Drag-and-drop `.pdf` (`pdfjs-dist` local worker), `.docx` (`mammoth`), `.txt`/`.md`, and scanned images parsed 100% in-browser.
- [ ] **Word-Level Redline Diffs:** Accept, Reject, or Edit proposed clause redlines, inspect the **Compiled Redlined Contract Diff** with word-level insertions/deletions, and toggle **Restore Local PII Vault** strictly in-browser before exporting Markdown or print-ready PDF.
- [ ] **Per-Clause `startChat()` Negotiation Drawer:** Multi-turn negotiation chat on any clause with quick legal prompts and one-click **Apply to Redline**.
- [ ] **PDF Auto-Signing:** Interactive PDF signing workflow with **party selection**, **auto-crop** to signature blocks, and **zoom** controls.

### D. Offline-First PWA & Local History
- [ ] **Installable Offline-First PWA:** `Offline Shell Ready` indicator; survives Chrome DevTools **Offline** reload via Service Worker (`sw.js`).
- [ ] **Local History (IndexedDB):** Redacted-only scan history persisted locally (load, delete, clear) with zero raw PII written to disk.

### E. Chrome Side-Panel Extension (`legalease-extension.zip`)
- [ ] **Companion Mode:** One-click audit of any live Terms of Service or Privacy Policy tab directly beside the page.
- [ ] **Draft Mode:** Draft responses/clauses directly from the side panel.
- [ ] **Explain Mode:** Highlight/explain complex legal clauses in plain English.
- [ ] **History:** View past redacted audits inside the extension.
- [ ] **`Alt+L` Shortcut:** Keyboard shortcut (`Alt+L`) to toggle/launch the LegalEase Chrome Side-Panel Extension.

---

## 3. Recommended <= 3-Minute Video Flow

| Timestamp | Segment | Key Callouts to Hit |
| :--- | :--- | :--- |
| **0:00 – 0:30** | **Privacy Vault & Proof of Privacy** | Open `https://legalease.nuelbuilds.dev`, show Stage 0 PII masking (12 categories + custom terms) and **Proof of Privacy affected-pages crop** before any model call. |
| **0:30 – 1:10** | **Hybrid Routing (`prefer_on_device` + `>48k` Flash-Lite)** | Run `PREFER_ON_DEVICE` on Gemini Nano (live stream + `ON-DEVICE` badge), then show automatic routing to **`Gemini 3.5 Flash-Lite`** for `>48k`-char documents and **Stage 1 vs. Stage 2 Delta**. |
| **1:10 – 1:50** | **Word-Level Redlines, Negotiation & PDF Auto-Signing** | Accept/Edit a clause, open `startChat()` **Negotiate**, show **word-level redline diffs** + **Restore Local PII Vault**, and demo **PDF auto-signing** (party selection, auto-crop, zoom). |
| **1:50 – 2:20** | **Offline PWA & Air-Gap `ONLY_ON_DEVICE`** | Show **Offline Shell Ready** + **Local History**, toggle DevTools **Offline**, reload, and run `ONLY_ON_DEVICE` with zero network requests. |
| **2:20 – 2:55** | **Chrome Extension (`Alt+L`)** | Press **`Alt+L`** on a live Terms of Service page to open the **LegalEase** Side-Panel Extension and demo **Companion**, **Draft**, **Explain**, and **History**. |
