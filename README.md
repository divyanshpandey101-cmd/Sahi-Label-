# SAHI LABEL – Legal Metrology Compliance Inspection Portal
### SIH 2026 Problem Statement: 26034
**Module 4: Officer Dashboard & Repository**  
**Module Lead:** Chitranshi

---

## 🎯 Module Overview & Responsibilities
This module is the core interface used by **Legal Metrology Inspectors and District Officers** to monitor inspections, search through scanned packaged commodities, audit individual rule compliance, and maintain a permanent regulatory record.

### Included Features:
1. **Officer Dashboard**:
   - High-level KPI overview cards: Total Scans, Compliant, Non-Compliant, Needs Review.
   - Interactive compliance rate circular gauge.
   - Rule violation frequency analytics across all 6 mandatory rules (**LM01 to LM06**).
   - Recent inspection feed with one-click inspection drill-down.
2. **Scan History / Repository**:
   - Comprehensive audit table of all scanned commodities.
   - Dynamic real-time search across: **Product Name**, **Manufacturer**, and **Scan ID**.
   - Multi-criteria filtering:
     - **Compliance Status**: *All*, *Compliant*, *Non-Compliant*, *Needs Review*
     - **Inspection Date**: *All Time*, *Today*, *Last 7 Days*, *Last 30 Days*
     - **Manufacturer**: Dynamic selection of unique brands
     - **Sort Order**: *Newest*, *Oldest*, *Most Violations*, *Product A–Z*
3. **Deep Scan Inspection View**:
   - Product package preview with simulated OCR detection bounding boxes and **₹1 coin scale calibration marker** (as specified in PS #26034).
   - In-depth display of all 6 statutory declarations under **Legal Metrology (Packaged Commodities) Rules, 2011**:
     - **LM01**: Manufacturer / Packer / Importer Name & Address (Rule 6(1)(a))
     - **LM02**: Net Quantity & Standard Measurement Units (Rule 6(1)(e) & Rule 12)
     - **LM03**: Maximum Retail Price (MRP incl. of all taxes) (Rule 6(1)(f))
     - **LM04**: Month & Year of Manufacture / Packing (Rule 6(1)(d))
     - **LM05**: Consumer Care & Grievance Redressal Cell (Rule 6(1)(m))
     - **LM06**: Minimum Font Height & Proportions (Rule 9, Table I & II)
   - Extracted text, statutory standards, violation rationale, and OCR confidence indicators.
   - Officer action panel: Field remarks log, sign-off verification stamp, and re-inspection flagging.
4. **LM Rules Reference Handbook**:
   - On-demand officer guide citing statutory provisions and penalty sections under the *Legal Metrology Act, 2009*.

---

## 👥 SIH Team Collaboration & Module Boundaries

| Team Member | Role | Responsibility |
|---|---|---|
| **Adi** | Backend & System Lead | Express API, PostgreSQL, authentication, endpoint routing |
| **Rawat** | OCR Lead | Tesseract OCR, image pre-processing, text & bounding-box extraction |
| **Divyansh** | Rule Engine Lead | LM01–LM06 compliance logic, font-height measurement algorithms |
| **Chitranshi** | **Dashboard & Repository Lead** | **Officer Dashboard, Search, Filters, Scan History, Repository & Details UI** |
| **Sonit** | Scan UI Developer | Camera capture, mobile photo upload, reference-object guide |
| **Aryan** | Reports & Legal Lead | PDF inspection reports, RULES.md, testing & sample packets |

> **Strict Boundary Notice:** This module **does not** perform backend DB storage, OCR processing, or rule calculation. It consumes structured data from the API/mock layer and presents an authoritative, government-grade inspection interface for the officer.

---

## 🔌 API Integration Guide for Adi (Backend Lead)

The frontend contains an **API-ready service layer** in `src/services/scanService.js` and `src/services/apiClient.js`.

### To connect the real Express + Postgres backend:
1. Create a `.env` file in the project root:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_USE_MOCK=false
   ```
2. The service layer is pre-configured to communicate with the following REST endpoints:
   - `GET /api/scans` -> Returns array of all inspection records.
   - `GET /api/scans/:id` -> Returns detailed scan with the 6 rule checks.
   - `GET /api/dashboard/stats` -> Returns summary counts and violation frequencies.
   - `PATCH /api/scans/:id/verify` -> Persists officer sign-off and remarks.

---

## 🚀 Running the Application

```bash
# 1. Navigate to the project directory
cd "C:\Users\Chitranshi\.gemini\antigravity\scratch\sahi-label-dashboard"

# 2. Start the Vite development server
npm run dev

# 3. Open the provided local URL in your browser (default: http://localhost:3000 or http://localhost:5173)
```
