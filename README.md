# ATB. — Personal Portfolio Website

A Django-based personal portfolio website built for a Web Development Intern challenge, featuring a warm cream and espresso editorial design, persistent light/dark mode toggling, responsive layout rules, and showcased full-stack and desktop projects.

- **Live Demo:** https://profile-portfolio-vzvh.onrender.com
- **GitHub Profile:** https://github.com/Shangg20
- **Contact:** anntrecia.balendo@evsu.edu.ph

---

## Features & Sections

- **Header & Theme Toggle:** Sticky navigation (`About`, `Work`, `Contact`) with persistent light and dark mode switching stored in `localStorage`.
- **About / Hero Section (`#about`):** Editorial typography (`Instrument Serif` and `Inter`), introduction, action links, profile card, and availability status indicator.
- **Selected Work (`#work`):**
  1. **CAPESONNECT** — PESO employment verification, job matching, and reporting platform serving five system roles (focused on Admin Side configurations, notification workflows, automated email verification, and administrative monitoring/referral support).
  2. **Color Sequence Game** — Static desktop pattern-recognition game built with Python and PyQt5 with UI layouts planned in Figma ([Repository](https://github.com/Shangg20/Color_Sequence_Game-Python_Static_Game.git)).
  3. **Find Odd One** — Static desktop visual discrimination and spot-the-difference game built with Python and PyQt5 with layouts planned in Figma ([Repository](https://github.com/Shangg20/Find_Odd_One_App-Python_Static_Game.git)).
- **Contact Section (`#contact`):** Direct email and GitHub links alongside an interactive inquiry form with client-side validation and status feedback.

---

## Tech Stack

- **Backend & Web Framework:** Python, Django, Gunicorn, WhiteNoise, `python-dotenv`
- **Frontend:** HTML5, CSS3 (custom properties, CSS Grid, responsive media queries), Vanilla JavaScript
- **Database & Hosting:** SQLite (local), Render Web Service

---

## Local Setup

1. **Clone the repository and enter the project folder:**
   ```bash
   git clone (https://github.com/Shangg20/Find_Odd_One_App-Python_Static_Game.git)
   cd profile_portfolio

2. **Create and activate a virtual environment (Windows PowerShell):**

  python -m venv .venv
  
  .\.venv\Scripts\Activate.ps1

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt

4. **Create a local .env file (ignored by Git):**

  SECRET_KEY=secret-key-created-in-your-own-terminal

  DEBUG=True

5. **Run migrations and start the development server:**

python manage.py migrate
  
python manage.py runserver

## Deployment on Render

**Build Command:**

pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate

**Start Command:**

gunicorn config.wsgi --log-file -

**Environment Variables:**

SECRET_KEY, DEBUG=False
  
