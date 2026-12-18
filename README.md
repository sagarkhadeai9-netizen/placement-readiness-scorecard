# Placement Readiness Scorecard

A modern full-stack **Placement Readiness Scorecard** platform built with **Python Django**, **MySQL**, and a modernized **Light/Dark Bento UI**, accompanied by an interactive static frontend ready for **Netlify**.

## Key Features

- **6-Pillar Deterministic Readiness Formula (0–100):**
  - Coding & DSA (`25%`)
  - Core CS Subjects — OOP, DBMS, OS, CN (`25%`)
  - Aptitude & Quantitative (`15%`)
  - Logical Reasoning (`15%`)
  - Normalized Academic CGPA (`10%`)
  - Communication Skills (`10%`)
- **MCQ & Strict All-or-Nothing MSQ Scoring Engine** (`assignments/logic/scoring.py`)
- **Student & Admin Portals:** Timed assessments, subject-wise charts, cohort leaderboard with tie-breaking, weak-area detection & action plans, and recruiter-ready student portfolio builder.
- **Interactive Netlify Frontend (`netlify-site/`):** Live Placement Readiness Scorecard calculator, weak-area diagnostics, and interactive Student / Leaderboard / Admin analytics previews.

## Local Django Setup

```bash
pip install -r requirements.txt
python manage.py migrate
python create_admin.py
python manage.py runserver
```

> Configure MySQL settings in `config/settings.py` (database `placement_readiness`).

## Netlify Deployment

`netlify.toml` publishes `netlify-site/` as the live interactive web app.
