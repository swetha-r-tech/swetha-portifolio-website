# Personal Portfolio Website (MERN-lite)

A full-stack portfolio: plain HTML/CSS/JS frontend + Node/Express backend +
MongoDB Atlas database. Built to satisfy the Thiranex "Personal Portfolio
Website" task: frontend, backend, database, and deployment.

```
portfolio/
├── server/              <- backend (Express + MongoDB)
│   ├── models/Project.js
│   ├── routes/projects.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── public/              <- frontend (served by the backend)
    ├── index.html
    ├── css/style.css
    └── js/script.js
```

The backend serves the frontend files AND the API, so you only deploy
**one** app, not two. Simplest path for a beginner on a deadline.

---

## Step 1 — Edit your info (5 min)

Open `public/index.html` and replace:
- The name "Sahana" in the hero and title
- The About paragraph
- Skills list
- Email / GitHub / LinkedIn links in the Contact section

---

## Step 2 — Create a free MongoDB Atlas database (10 min)

1. Go to https://www.mongodb.com/cloud/atlas/register and sign up (free).
2. Create a free "M0" cluster (any provider/region is fine).
3. Under **Database Access**, create a user with a username + password.
4. Under **Network Access**, click "Add IP Address" → "Allow Access from Anywhere" (0.0.0.0/0) — fine for a student project.
5. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Add a database name before the `?`, e.g. `.../portfolioDB?retryWrites=true...`

---

## Step 3 — Run it locally (5 min)

```bash
cd server
npm install
copy .env.example .env      # Windows (use "cp" on Mac/Linux)
```

Open `server/.env` and paste your real connection string into `MONGO_URI`.

```bash
npm start
```

You should see:
```
MongoDB connected successfully
Server running at http://localhost:5000
```

Open **http://localhost:5000** in your browser — that's your portfolio.

---

## Step 4 — Add a project to the database

The page starts empty (it shows example cards until you add real data).
With the server running, open a **second terminal** and run:

```bash
curl -X POST http://localhost:5000/api/projects ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"CoolGrid\",\"description\":\"IoT system to mitigate urban heat islands.\",\"techStack\":[\"IoT\",\"React\",\"Node.js\"],\"githubLink\":\"https://github.com/your-username/coolgrid\"}"
```

(On Mac/Linux/Git Bash, use `\` instead of `^` for line breaks, or just
paste it as one line.)

Refresh the browser — your project now appears, loaded live from MongoDB.
Add one entry per real project you've built.

---

## Step 5 — Deploy today (15–20 min) — Render (free)

Render can host the whole app (frontend + backend + it talks to your Atlas DB) in one place.

1. Push this `portfolio` folder to a new GitHub repository.
2. Go to https://render.com → sign up with GitHub.
3. Click **New → Web Service**, select your repo.
4. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Under **Environment Variables**, add:
   - `MONGO_URI` = your Atlas connection string
6. Click **Create Web Service**. Wait ~2 minutes for the first deploy.
7. Render gives you a live URL like `https://your-app.onrender.com` —
   that's your submission link.

> Alternative: if you'd rather deploy frontend and backend separately
> (e.g. frontend on Netlify/Vercel, backend on Render), that also
> satisfies the "Netlify/Vercel/Heroku" requirement — just update the
> `fetch("/api/projects")` URL in `public/js/script.js` to your backend's
> full URL instead of a relative path.

---

## What to submit

- GitHub repo link
- Live deployed URL (from Render)
- Mention in your submission: "Frontend: HTML/CSS/JS, Backend: Node.js/Express, Database: MongoDB Atlas, Deployed on Render"

---

## Troubleshooting

- **"MongoDB connection error"** → double check username/password in
  `MONGO_URI` (no `< >` brackets left in) and that Network Access allows
  your IP (or 0.0.0.0/0).
- **Page loads but shows example projects only** → you haven't POSTed
  any real projects yet (Step 4), or POST failed — check the terminal
  running `npm start` for errors.
- **Port already in use** → change `PORT` in `.env` to something else,
  e.g. `5050`.
