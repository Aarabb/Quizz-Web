# QuizArena

A complete quiz website: account creation/login, a dashboard to enroll in a quiz, a timed quiz runner, and a results page with full answer review. No backend — everything is stored in the visitor's own browser via `localStorage`.

## Files

- `index.html` — page structure for every screen (login, dashboard, enroll, quiz, results, history)
- `style.css` — all visual styling
- `app.js` — all behavior: accounts, timer, scoring, navigation
- `data.js` — the 10 quizzes and their questions/answers. Edit this to add or change quizzes.

## Run it locally

You don't need to install anything. Two options:

**Easiest:** Just double-click `index.html` to open it in your browser.

**Better (avoids minor browser quirks):** Serve it over a local web server:
```
cd quizarena
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Host it for real (so others can use it)

Since it's just static files, any static host works — drag-and-drop, no build step:

- **Netlify** — drag the `quizarena` folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
- **GitHub Pages** — push the folder to a GitHub repo, enable Pages in repo settings
- **Vercel / Cloudflare Pages** — similar drag-and-drop or git-based deploy

## Important: data is per-browser, per-device

Accounts and quiz results are stored in `localStorage`, which is local to one browser on one device. This means:
- A person's account on their phone won't show up on their laptop
- Clearing browser data wipes accounts and history
- There's no way for you (the site owner) to see everyone's results in one place

This is intentional for a no-backend setup and fine for personal use, a small group, or a prototype. If you later want shared accounts and a central results dashboard, you'd need a real backend (Node + a database) — happy to build that version when you're ready.

## Editing or adding quizzes

Open `data.js`. Each quiz looks like this:

```js
{
  id: "unique-id",
  title: "Quiz Title",
  category: "Category Name",
  difficulty: "Easy" | "Medium" | "Hard",
  minutes: 5,              // time limit
  questions: [
    {
      prompt: "Question text?",
      options: ["A", "B", "C", "D"],
      correctIndex: 0,      // index into options, 0-based
      explanation: "Why this answer is correct."
    },
    // ...more questions
  ]
}
```

Add a new object to the `QUIZZES` array to add a new quiz — it'll automatically appear on the dashboard.

## Security note

Passwords are stored locally with a simple non-cryptographic hash — fine for a local demo/prototype, but **not secure enough for real user data or production use**. If you go live with real users, that's one of the first things to upgrade alongside moving to a real backend.
