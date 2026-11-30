<div align="center">

# 🌾 KrishiTrace AI (HarvestX)
### Agricultural Pesticide Auditing & Residue Traceability Platform
*Hackathon Project ID: TX-AGR-02*

[![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20TypeScript-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/Backend-Python%20FastAPI-green?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Supabase](https://img.shields.io/badge/Database-PostgreSQL%20%2F%20Supabase-orange?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Progressive%20Web%20App-purple?style=for-the-badge)](https://web.dev/progressive-web-apps/)

</div>

---

## 🌟 Vision & Overview

**KrishiTrace AI (HarvestX)** is an end-to-end, real, and functional agricultural pesticide auditing and residue traceability platform. Built to bridge the trust gap between smallholder farmers, regulatory agricultural officers, and international exporters, KrishiTrace AI guarantees compliance with Pre-Harvest Interval (PHI) standards and Maximum Residue Limits (MRL) through a deterministic compliance engine.

Our platform supports dual-language operation (**English** and **Odia**) to ensure seamless accessibility for farmers in rural agricultural regions.

---

## 🔄 Core Traceability Workflow

```mermaid
graph LR
    A[Farmer Registration] --> B[Farm Registration]
    B --> C[Crop Registration]
    C --> D[Pesticide Application]
    D --> E[Compliance Evaluation]
    E --> F[Harvest Eligibility]
    F --> G[Batch Creation]
    G --> H[QR Generation]
    H --> I[Exporter Verification]
    I --> J[Traceability Report]
```

1. **Farmer & Farm Registration**: Farmers register their agricultural land parcels with geo-mapping support.
2. **Crop & Pesticide Logging**: Track crop varieties and record precise pesticide applications (chemical, dosage, application method, date).
3. **Deterministic Compliance Evaluation**: Backend checks chemical authorization, calculates mandatory PHI wait times, and validates MRL thresholds.
4. **Harvest Eligibility**: Automated check preventing premature harvesting of pesticide-treated crops.
5. **Batch Creation & QR Generation**: Harvested produce is assigned unique batch numbers with secure QR codes.
6. **Exporter Verification & Audit**: International buyers scan QR codes to instantly verify compliance history, lab test results, and download immutable traceability reports.

---

## 👥 User Roles & Permissions

| Role | Core Responsibilities |
| :--- | :--- |
| **Administrator** | System statistics, user/officer management, global compliance monitoring, and immutable audit log inspection. |
| **Agricultural Officer** | Farm verification, pesticide application review, compliance warning inspection, and harvest/batch review. |
| **Farmer** | Farm/crop management, pesticide application logging, harvest eligibility checking, AI assistant usage, and batch QR code generation. |
| **Exporter** | QR code scanning & verification, batch inspection, traceability record viewing, and verified report downloads. |

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui pattern, React Router v6, Recharts, Leaflet, PWA.
- **Backend**: Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL (Supabase).
- **AI Gateway**: Backend-only service powered by Google Gemini API (with `LLMProvider` abstraction for OpenRouter / multi-model support). API keys are strictly kept secure in backend environment variables.
- **Localization**: `i18next` supporting English and Odia.

---

## 🎨 Design Identity

KrishiTrace AI is built with an enterprise-grade, agricultural-tech aesthetic:
- **Forest Green** (`#1B4332`) & **Leaf Green** (`#40916C`) primary color palette.
- **Warm Cream** (`#F5F5DC`) backgrounds with clean white cards (`#FFFFFF`).
- Rounded UI components (`rounded-xl`, `rounded-2xl`) and responsive layouts designed for both desktop command centers and mobile-first farmer interfaces.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/akshathsinha08/harvestx-krishitrace-ai.git
cd harvestx-krishitrace-ai
```

### 2. Run the Frontend
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📂 Project Structure

```
harvestx-krishitrace-ai/
├── CLAUDE.md                  # Project instructions & architectural guidelines
├── docs/                      # Comprehensive technical documentation
│   ├── PRD.md                 # Product Requirements Document
│   ├── ARCHITECTURE.md        # System Architecture & Data Flows
│   ├── DATABASE.md            # PostgreSQL Schema & ERDs
│   ├── API.md                 # REST API Specifications
│   └── DEVELOPMENT_LOG.md     # Phase-by-phase development log
└── frontend/                  # React PWA frontend
    ├── src/
    │   ├── components/        # UI primitives & common components
    │   ├── contexts/          # Auth & application state
    │   ├── i18n/              # English & Odia localization files
    │   ├── layouts/           # Dashboard & Navigation layouts
    │   ├── pages/             # Role dashboards & verification views
    │   └── routes/            # Role-based protection guards
    └── package.json
```

---

## 📄 Documentation

Detailed architecture and design specifications are maintained in the [`docs/`](docs/) directory:
- [Product Requirements (PRD)](docs/PRD.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE.md)
- [API Endpoints](docs/API.md)
- [Development Log](docs/DEVELOPMENT_LOG.md)

---

## 📜 License

This project is developed for hackathon project **TX-AGR-02**. All rights reserved.

<div align="center">
  🤖 Generated with <a href="https://claude.com/claude-code">Claude Code</a>
</div>
