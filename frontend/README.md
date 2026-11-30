# KrishiTrace AI - HarvestX

A professional agricultural pesticide auditing and residue traceability platform.

## Project Overview
KrishiTrace AI helps farmers record pesticide applications, helps agricultural officers evaluate compliance, and enables exporters to verify agricultural batches through QR-based traceability.

## Current Progress (Phase 5 - Frontend Foundation)
The frontend foundation for the KrishiTrace AI platform has been established with a focus on a professional agricultural SaaS aesthetic.

### Completed Milestones:
- **Design System**:
    - Configured custom Tailwind CSS theme with Forest Green and Leaf Green primary colors.
    - Established a "Cream" and "White" background system for high-contrast, professional readability.
    - Implemented rounded UI components and consistent spacing/typography.
- **Infrastructure**:
    - Set up **React**, **TypeScript**, and **Vite** environment.
    - Integrated **Tailwind CSS** for styling.
    - Established a **Centralized API Service** architecture using Axios.
    - Established **Authentication Context** for role-based access control.
- **Localization**:
    - Implemented **i18next** for multi-language support (English and Odia).
    - Created centralized translation files for the Farmer application.
- **Routing & Layout**:
    - Configured **React Router** with a comprehensive routing map:
        - `/admin` (Management)
        - `/officer` (Compliance Oversight)
        - `/farmer` (Daily Operations)
        - `/exporter` (Verification)
    - Implemented a responsive **Dashboard Layout** with a collapsible sidebar and mobile-optimized navigation.
- **Component Library**:
    - Built core UI components: `Button`, `Input`, `Card`.
    - Implemented responsive layouts for both Desktop and Mobile.
- **Security & Architecture**:
    - Role-based route guards.
    - Centralized state management for Auth and Localization.
    - Environment-aware API configuration.

## Technology Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **State Management**: React Context, TanStack Query (Planned)
- **Backend (Planned)**: FastAPI, PostgreSQL (Supabase)
- **AI Integration**: Google Gemini / OpenRouter via Backend Gateway

## Development Commands
- **Start Dev Server**: `npm run dev`
- **Build Project**: `npm run build`
- **Linting**: `npm run lint`
