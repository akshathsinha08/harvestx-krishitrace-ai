# HARVESTX — KRISHITRACE AI
## Product Requirements and Architecture

Act as the lead software architect for HarvestX.

We are building a real, functional agricultural pesticide auditing and residue traceability platform for hackathon project TX-AGR-02.

### PRODUCT VISION

KrishiTrace AI will help farmers record pesticide applications, help agricultural officers evaluate compliance, and enable exporters to verify agricultural batches through QR-based traceability.

### USER ROLES

1. Administrator
   - Monitor system statistics.
   - Manage users, farmers and officers.
   - Monitor compliance and audit reports.

2. Agricultural Officer
   - Verify farmers and farms.
   - Review pesticide applications.
   - Inspect compliance warnings.
   - Review harvest and batch records.

3. Farmer
   - Register and manage farms.
   - Register crops.
   - Record pesticide applications.
   - Check harvest eligibility.
   - Use an AI assistant.
   - Generate and access batch QR codes.

4. Exporter
   - Scan and verify QR codes.
   - Inspect batch information.
   - View traceability records.
   - Download verification reports.

### CORE WORKFLOW

Farmer Registration
→ Farm Registration
→ Crop Registration
→ Pesticide Application
→ Compliance Evaluation
→ Harvest Eligibility
→ Batch Creation
→ QR Generation
→ Exporter Verification
→ Traceability Report.

### VISUAL IDENTITY

Use the supplied HarvestX reference image as the visual source of truth.

- Forest green.
- Leaf green.
- Cream backgrounds.
- White cards.
- Rounded components.
- Agricultural imagery.
- Professional typography.
- Enterprise desktop dashboard.
- Simple mobile farmer interface.

Do not create a generic admin template.

### LANGUAGE

The farmer application must support:
- Odia.
- English.

Use centralized localization files.

### TECHNICAL STACK

- React and TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.
- FastAPI.
- PostgreSQL.
- SQLAlchemy.
- Alembic.
- Supabase database hosting.
- Leaflet.
- Recharts.
- Progressive Web App.

### AI ARCHITECTURE

The AI coding environment and the AI provider used inside HarvestX are completely independent.

The application must support a hosted LLM API through a backend-only AI gateway.

Start with Google Gemini API, but create a provider abstraction so another compatible provider, such as OpenRouter, can be added without changing frontend code or business logic.

API credentials must remain exclusively in backend environment variables.

The AI assistant will support Odia and English.

It can explain compliance results and answer agricultural platform questions using authorized farmer context.

It must never independently invent pesticide safety regulations, PHI values, MRL values or legal compliance decisions.

### COMPLIANCE ARCHITECTURE

Build a deterministic backend compliance engine.

Use versioned and sourced pesticide rules.

Separate:
- Pesticide application compliance.
- PHI-based harvest eligibility.
- Laboratory residue testing.
- MRL evaluation.

Missing or unverified information must produce a review-required or insufficient-data status.

### ENGINEERING REQUIREMENTS

- Secure authentication.
- Role-based access control.
- REST APIs.
- Persistent PostgreSQL records.
- Data validation.
- Audit logs.
- Database migrations.
- Automated tests.
- Environment-based configuration.
- Responsive layouts.
- Offline-capable farmer PWA.

### DEVELOPMENT INSTRUCTIONS

Before implementation:
1. Analyze requirements.
2. Design system architecture.
3. Design database relationships.
4. Define API contracts.
5. Divide the work into milestones.
6. Identify technical risks.

Do not implement the complete project in one attempt.

Work in small, independently testable milestones.

Maintain documentation throughout development.
