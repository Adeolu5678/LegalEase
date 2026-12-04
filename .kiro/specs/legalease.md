# LegalEase — System Specification

## Architecture
- **Web App (`src/`):** React 19 + TypeScript + Vite PWA with client-side PDF/DOCX parsing (`pdfjs-dist`, `mammoth`), deterministic local PII masking, hybrid Gemini Nano + Cloud Gemini routing, word-level redline diffs, 1-click clause negotiation, and interactive PDF auto-signing.
- **Chrome Extension (`extension/`):** Manifest V3 popup (`Alt+L`) sharing `src/lib/*` for Explain, Draft, Placeholder Autofill, and History with exact URL + scroll-position restoration.
