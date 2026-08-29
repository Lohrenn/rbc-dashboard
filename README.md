
# Royal Bank of Canada (RBC) Enterprise Intelligence & C-Suite Dashboard

An interactive, C-Suite executive financial command center built with React, Vite, and Tailwind CSS. This application visualizes high-level enterprise metrics including Net Income, ROE, EPS, and CET1 ratios, and features dynamic scenario modeling for strategic C-suite decision-making.

---

## 🌟 Executive Features

* **KPI Executive Overview:** Real-time summary cards displaying core financial performance metrics (FY2025 C$20.4B Net Income, 16.3% ROE, C$14.07 EPS, 13.5% CET1).
* **Multi-Segment Financial Analytics:** Interactive tab navigation dissecting segment earnings mix, NIM spreads, AI operational savings, and ESG sustainable capital deployment.
* **Sensitivity & Scenario Modeler:** Dynamic C-Suite calculator allowing executives to simulate FY2026 earnings based on rate shifts, cost-to-income ratios, and loan loss provisions.
* **Multi-Currency Toggle:** Seamless visual switching between CAD  ($C) and USD ($$) reporting context.

---

## 🛠️ Technical Stack & Architecture

* **Frontend Framework:** React 18+ (using Vite for fast HMR bundling)
* **Styling & UI:** Tailwind CSS v4 + `@tailwindcss/vite`
* **Data Visualization:** Recharts (Area Charts, Composed Spread Charts, Segment Pie Distributions)
* **Iconography:** Lucide React
* **Data Handling:** SheetJS (`xlsx`) for data parsing and executive exports

---

## 🚀 Step-by-Step Build & Implementation Log

### Step 1: Environment & Project Setup

* Initialized a Vite + React application within a Linux container environment (`Penguin`/ChromeOS).
* Structured standard component routing and clean project directories (`src/App.jsx`, `src/index.css`).

### Step 2: Package & Dependency Management

* Configured core visualization, styling, and data processing libraries via NPM:
  ```bash
  npm install recharts lucide-react xlsx
  npm install -D tailwindcss @tailwindcss/vite
  ```


* Resolved missing dependency imports (`plugin:vite:import-analysis`) and system pathing within local project scopes.

### Step 3: UI Design System & Corporate Branding

* Configured Tailwind CSS v4 in `src/index.css` using standard directive entries (`@import "tailwindcss";`).
* Applied official Royal Bank of Canada corporate styling (Navy `#0051A5` primary highlights, executive card styling, high-contrast grid layouts, and responsive typography).

### Step 4: Component Logic & State Management

* Built React state structures (`useState`, `useMemo`) to manage currency toggles, multi-tab view switching, and real-time interest/cost sensitivity calculations.
* Optimized UI components for immediate rendering and clear data readability.

### Step 5: Enterprise Refactoring & Local Deployment

* Removed debug markers and standard external credits to align with internal C-Suite presentation standards.
* Executed development server scripts (`npm run dev`) across local ports (`http://localhost:5177/`).
