# 🇮🇳 NPS Saathi — Your Trusted Pension Companion

[![CI](https://github.com/AnnRosePT/nps/actions/workflows/ci.yml/badge.svg)](https://github.com/AnnRosePT/nps/actions)
[![Build & Test](https://img.shields.io/badge/tests-132%20passed-brightgreen.svg)](https://github.com/AnnRosePT/nps)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**NPS Saathi** is an AI-powered, multilingual web platform designed to simplify the National Pension System (NPS) for every Indian citizen. It empowers individuals to plan their retirement with confidence through intuitive simulation tools, voice-guided AI assistance, and seamless DigiLocker integration.

---

## 🌟 Key Features

- 📉 **Inflation & Real Purchasing Power Estimator**: Calculate real pension purchasing power at retirement and mid-retirement with step-up multipliers.
- ⏳ **NPS Deferment & Continuation Planner (Age 60–75)**: Model corpus growth when deferring lump-sum withdrawal, annuity purchase (up to 3 years), or continuing contributions until age 75.
- 📍 **PFRDA POP & eNPS Locator Directory**: Search authorized banks, India Post, and online eNPS portals with supported services and toll-free helplines.
- ⚖️ **NPS vs. PPF vs. EPF/VPF Wealth Comparator**: Side-by-side compounding projections and Section 80CCD(1B) tax savings comparisons.
- 🚪 **NPS Exit & Annuity Split Planner**: Compare Superannuation (60/40) vs. Premature Exit (20/80) rules and ₹5L/₹2.5L 100% lump-sum thresholds.
- 🗓️ **Systematic Lump Sum Withdrawal (SLW) Planner**: Simulate phased monthly, quarterly, or annual withdrawals of the 60% corpus up to age 75.
- 🧾 **CRA & POP Fee Transparency Calculator**: Compare AMC, transaction fees, and eNPS vs. POP charges across Protean, KFintech, and CAMS.
- ✅ **NPS KYC & Compliance Checklist**: Track PAN-Aadhaar seeding, CKYC, bank penny-drop, FATCA, and nominee compliance progress.
- 📑 **PFRDA Master Circulars Directory**: Searchable repository of statutory circulars covering exit norms, investment caps, and grievance SLAs.
- ⏰ **Annual Contribution & PRAN Active Status Tracker**: Track fiscal year deposits against the ₹1,000 threshold to prevent CRA account freeze.
- 🏢 **Corporate NPS 80CCD(2) Tax Optimizer**: Maximize employer contributions (10% private, 14% govt) exempt under both Old and New Tax Regimes.
- 👥 **NPS Nominee & Succession Allocation Manager**: Manage up to 3 nominees with 100% share verification and minor guardian compliance.
- ⚖️ **Tier-I vs Tier-II Account Comparison & Advisor**: Interactive side-by-side matrices and personalized goal-based account recommendations.
- 💳 **Digital e-PRAN Card Generator**: Interactive card preview, Luhn PRAN formatting, QR code payload generation, Tier I & II status, and PDF/Print ready export.
- 📈 **Historical NAV Tracker & PFM Comparison**: Real-time NAV records, multi-window CAGR benchmarks (1Y, 3Y, 5Y, Inception), and expense ratio cap (< 0.09%) compliance.
- 🔄 **Scheme Switch & Rebalancing Simulator**: 100% tax-free asset reallocation under Section 10(44), age-based equity glide path checks, and 5-year wealth projection delta.
- 📊 **Interactive Pension Simulator**: Accurately estimate retirement corpus, monthly annuity payouts, and tax savings under Tier I & Tier II NPS accounts. Includes year-by-year CSV export.
- 💰 **Tier-II Voluntary Savings & Liquidity Planner**: Calculate market-linked wealth generation with zero lock-in and compare returns against traditional Bank Fixed Deposits (FD).
- 📜 **Annuity Service Providers (ASP) & Quotations**: Compare lifelong monthly pensions from PFRDA-empanelled insurers (LIC, SBI Life, HDFC Life, ICICI Pru) with Return of Purchase Price (ROP) options.
- 🩺 **Pension Health & Readiness Score**: Get an instant retirement readiness index (0-100), income replacement assessment, and actionable savings recommendations.
- 💸 **PFRDA Partial Withdrawal Limit Calculator**: Verify emergency withdrawal eligibility under PFRDA Regulation 8 (up to 25% of own contributions, 3-year tenure rule).
- ⚖️ **Asset Allocation & Portfolio Rebalancer**: Age-based risk capacity diagnostics to maintain ideal equity vs. fixed-income exposure.
- 🏛️ **NPS Schemes & Fund Managers Explorer**: Real-time performance metrics for top Pension Fund Managers (SBI, LIC, HDFC, ICICI, UTI, Kotak) with dynamic Auto Choice Lifecycle rebalancing (LC75, LC50, LC25).
- 🤖 **AI-Powered Pension Assistant**: Get instant, contextual guidance on rules, returns, tax exemptions, and scheme choices with Web Speech Text-to-Speech (TTS) narration.
- 🎙️ **Voice Query & Multilingual Support**: Fully localized in English, Hindi (हिंदी), Tamil (தமிழ்), and Malayalam (മലയാളം).
- 🔒 **DigiLocker Integration**: Paperless e-KYC authentication, 6-digit OTP verification, and digitally signed certificate issuance.
- ⚖️ **Tax Regime & Savings Advisor**: Compare Old vs. New Tax Regimes with Section 80CCD(1), 80CCD(1B) extra ₹50k, and 80CCD(2) employer contribution exemptions.
- 🛡️ **PFRDA Grievance Redressal (CGMS)**: Centralized complaint lodging, SLA turnaround tracking across Protean & KFintech, and Ombudsman escalation assistance.
- 👓 **Senior Citizen & Accessibility Mode**: Keyboard shortcut (`Alt + S`), high-contrast themes, scalable typography, and simplified navigation for seniors.
- 📈 **Personalized Financial Dashboard**: Track investments, pension health scores, and asset allocation across equity, corporate bonds, and government securities.

---

## 🛠️ Tech Stack

- **Frontend**: [React 18](https://react.dev/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling**: [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Lucide Icons](https://lucide.dev/)
- **State & Data**: [TanStack Query](https://tanstack.com/query)
- **Internationalization**: [i18next](https://www.i18next.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.0 or higher)
- npm, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/AnnRosePT/nps.git
cd nps

# Install dependencies
npm install

# Start development server
npm run dev
```

### Running Tests

```bash
# Run all unit tests with Vitest
npm test

# Run build bundle check
npm run build
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
