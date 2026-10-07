# 🏛️ Personal Finance Tracking Service

A production-grade, full-stack personal finance application engineered with **FastAPI**, **PostgreSQL**, and **React (TypeScript)**. Built with strict role-based data isolation, automated schema validation, defensive error handling, and containerized deployment.

---

## 🏗️ Architecture & Core Invariants

- **Multi-Tenant Authorization & Security:** Implements OAuth2 Password Bearer flow with bcrypt-hashed credentials and scoped CRUD layers to prevent Insecure Direct Object References (IDOR).
- **Type-Safe Contract Enforcement:** End-to-end data validation utilizing Pydantic v2 on the backend and strict TypeScript interfaces across the React client.
- **Defensive Error Handling:** Standardized error response serialization ensuring predictable failure modes with zero unhandled client crashes.
- **Isolated Testing Harness:** Comprehensive unit and integration test suite executing via `pytest` with ephemeral database fixtures.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + TypeScript (Strict Mode)
- **Tooling:** Vite, Tailwind CSS v4
- **Routing & State:** React Router 7, Context API
- **HTTP Client:** Axios with custom request/response interceptors

### Backend
- **Framework:** Python 3.12+, FastAPI
- **ORM & Database:** SQLAlchemy, PostgreSQL (SQLite fixture testing)
- **Validation & Security:** Pydantic v2, `pydantic-settings`, Bcrypt, Python-JOSE
- **Testing:** Pytest, HTTPX AsyncClient

---

## 🚀 Getting Started

### Backend Setup
```bash
cd finance-app-backend
python -m venv .venv
source .venv/bin/activate  # Or .venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn main:app --reload

### Frontend Setup
```bash
cd finance-app-frontend
npm install
npm run dev

👤 Author
Phillip Oyolu — Software Engineer

GitHub: github.com/PhillipOyolu

LinkedIn: linkedin.com/in/phillipoyolu