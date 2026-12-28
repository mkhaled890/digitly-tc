# Digitly-TC — Custom PC Builder & AI Hardware Advisor

Digitly-TC is a full-stack custom PC building platform that helps users configure compatible PC rigs, consult an AI-powered hardware advisor, and save builds to their personal account.

- **Live Frontend (GitHub Pages):** https://mkhaled890.github.io/digitly-tc
- **Live Frontend (Render):** https://digitly-tc.onrender.com
- **Live Backend API (Render):** https://digitly-tc-backend.onrender.com

---

## Features

- **Compatibility-Locked Custom PC Builder:** Filters motherboards by CPU socket, RAM by DDR generation, and PSUs by estimated wattage headroom (including 150W safe headroom).
- **AI Build & Compatibility Advisor:** Uses a backend-side Gemini API integration to generate custom PC build blueprints and answer hardware compatibility questions.
- **One-Click Transfer to Builder:** Automatically maps and pre-selects AI-recommended parts inside the Custom PC Builder.
- **User Accounts & Role-Based Access Control (RBAC):** Supports authentication, saved user builds, and an Admin dashboard gated via `role` (`x-user-role`).
- **Cloud Database Persistence:** Backed by a MySQL database hosted on Railway.

---

## Tech Stack

- **Frontend:** React, React Router (`HashRouter`), Axios, Material UI Icons
- **Backend:** Node.js, Express, MySQL2, Gemini API
- **Database:** MySQL (hosted on Railway)
- **Deployment:** GitHub Pages (frontend), Render (backend & static mirror)

---

## Local Setup Instructions

### 1. Clone the repository
```bash
git clone [https://github.com/mkhaled890/digitly-tc.git](https://github.com/mkhaled890/digitly-tc.git)
cd digitly-tc