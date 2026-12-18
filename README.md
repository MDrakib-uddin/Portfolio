# Rakib Uddin — AI Researcher & Machine Learning Engineer Portfolio

Personal research and engineering portfolio for **Rakib Uddin**, showcasing work across empirical AI research, applied machine learning experiments, and production ML engineering systems.

## Research Areas

- **Natural Language Processing (NLP)** — Transformer-based language understanding, token-level structured prediction, and retrieval-grounded reasoning.
- **Vision-Language Models (VLMs)** — Multimodal alignment, fine-grained visual reasoning, and cross-modal transfer.
- **3D Vision** — Geometric representations from visual observations, depth cues, and multi-view structures.
- **Spatial Intelligence** — Relational reasoning across object scale, viewpoint, and structured physical environments.
- **World Models** — Latent predictive dynamics and counterfactual simulation for sequential planning.
- **Embodied AI** — Perception-action loops grounded in interactive environments.
- **Explainable AI (XAI)** — Interpretability, feature attribution, calibration, and transparent failure analysis.

## Key Sections & Features

- **Hero & Overview (`Hero.tsx`, `About.tsx`)** — AI Researcher & ML Engineer positioning, interactive research area badges, CV download (`/Rakib-resume.pdf`), and quick access to CLI mode.
- **Experience (`Experience.tsx`)** — Industry experience including the **Machine Learning Engineer Internship at FlyRank AI** (Search Intelligence & Content Opportunity Scoring, leakage-aware feature engineering, leakage audits, error analysis, and reproducible notebooks).
- **Publications (`Publications.tsx`, `src/data/publications.ts`)** — Dedicated academic section with status badges, author highlighting, expandable abstracts, artifact links (`PDF`, `arXiv`, `DOI`, `Code`), and BibTeX copy support (currently maintained as a clean placeholder until papers are published or posted).
- **Unified Projects & Research Notes (`Projects.tsx`, `src/data/projects.ts`, `/projects`, `/work/:slug`)** — Research experiments and ML engineering systems unified under one filterable section (`All`, `Research`, `Engineering`), with structured research notes covering setup, method, metrics, failure analysis, and limitations.
- **Education, Technical Stack & Competitive Programming** — Formal CSE degree & certifications, AI/ML/LLM/MLOps stack (`PyTorch`, `TensorFlow`, `Transformers`, `LangChain`, `RAG / GraphRAG`, `FastAPI`, `Docker`, `Kubernetes`, `MLflow`), and competitive programming profiles (`Codeforces`, `CodeChef`, `LeetCode`, etc.) with a theme-synced GitHub contribution calendar.
- **Interactive AI Assistant & CLI Terminal (`Chatbot.tsx`, `TerminalOverlay.tsx`)** — Portfolio assistant supporting live Gemini API responses (`VITE_GEMINI_API_KEY` or browser-saved key) plus a bilingual (English/Bengali) local portfolio fallback, alongside an interactive terminal overlay.
- **Dark & Light Theme (`ThemeToggle.tsx`)** — Seamless switching between Obsidian Dark and Academic Light modes.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion
- **AI & Data Visualization:** `@google/genai`, `react-markdown`, `react-github-calendar`, `lucide-react`, `react-icons`
- **Forms & Routing:** `react-router-dom`, `@emailjs/browser`, `@tanstack/react-query`

## Project Structure

```text
├── public/                 # Static assets, resume PDF, manifest, service worker
├── src/
│   ├── components/         # Page sections, Chatbot, TerminalOverlay, ThemeToggle, UI primitives
│   │   └── motion/         # Shared Framer Motion reveal & heading components
│   ├── data/
│   │   ├── profile.ts      # Academic profile links (Hugging Face, Scholar, ORCID)
│   │   ├── projects.ts     # Research experiments, engineering projects, and writeups
│   │   └── publications.ts # Publication entries, statuses, and BibTeX metadata
│   ├── lib/
│   │   └── portfolioData.ts# Grounded knowledge prompt for the AI assistant
│   └── pages/              # Index, AllProjects (/projects), Writeup (/work/:slug), NotFound
├── .env.example            # Optional environment variables template
├── vercel.json             # Vercel build & SPA rewrite configuration
└── netlify.toml            # Netlify build & SPA redirect configuration
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure optional environment variables:**
   Copy `.env.example` to `.env.local` if you want live Gemini chat and EmailJS form submissions:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Lint & build for production:**
   ```bash
   npm run lint
   npm run build
   ```

## Updating Content

- **Add a publication:** Edit `publications` in `src/data/publications.ts`. Once an entry is added, `Publications.tsx` renders it automatically with status tags, abstract toggle, and BibTeX copy.
- **Add Google Scholar / ORCID:** Update `academicProfiles` in `src/data/profile.ts`.
- **Add or update projects / metrics:** Edit `src/data/projects.ts`.

## Deployment

- **Vercel:** Configured via `vercel.json` with SPA rewrites and `sw.js` no-cache headers.
- **Netlify:** Configured via `netlify.toml` and `public/_redirects`.

## License

MIT License — see [LICENSE](./LICENSE).
