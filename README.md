# GrammarPro — Interactive English Grammar Learning App

A production-grade, mobile-first grammar learning platform built with pure HTML, CSS, and JavaScript. No frameworks, no backend — fully static and GitHub Pages ready.

---

## 🚀 Features

- **120 Grammar Rules** with explanations and quizzes
- **Interactive Quiz System** — MCQ with instant feedback, scoring, XP
- **Progress Tracker** — localStorage-based, tracks completed rules, accuracy, streaks
- **Test Mode** — 10/25/50 random questions with optional timer
- **Weak Topic Analysis** — auto-detects rules you get wrong most
- **Favorites / Bookmarks** — save important rules
- **Dark Mode** — toggle + persists across sessions
- **AI Explanations** — deeper explanations via OpenAI API (key stored locally)
- **Search** — search by rule number, keyword, or topic
- **Confetti** — perfect score celebration
- **Keyboard Shortcuts** — /, D, 1-4, →, Esc
- **Responsive** — sidebar on desktop, bottom nav on mobile

---

## 📁 File Structure

```
grammarpr0/
├── index.html      ← Main app shell
├── style.css       ← All styles (dark mode, animations, responsive)
├── script.js       ← All app logic (quiz, test, progress, AI, search)
├── data.js         ← 120 grammar rules (your data file)
└── README.md       ← This file
```

---

## 🌐 How to Host on GitHub Pages

### Step 1 — Create a GitHub Repository
1. Go to [github.com](https://github.com) and sign in
2. Click **New Repository**
3. Name it `grammarpr0` (or anything you like)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload Files
Upload all 4 files:
- `index.html`
- `style.css`
- `script.js`
- `data.js`

You can drag-and-drop them into the GitHub web interface, or use Git:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/grammarpr0.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repository **Settings**
2. Click **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Choose **main** branch and **/ (root)** folder
5. Click **Save**

### Step 4 — Access Your App
Wait 1–2 minutes, then visit:
```
https://YOUR_USERNAME.github.io/grammarpr0/
```

---

## 🤖 How to Add OpenAI API Key (for AI Explanations)

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new API key (starts with `sk-...`)
3. Open the GrammarPro app
4. Go to **Settings** (gear icon)
5. Paste your key in the **AI Explanations** field
6. Click **Save Key**

The key is stored only in **your browser's localStorage** — it is never sent anywhere except directly to the OpenAI API when you click "Explain More".

> ⚠️ **For personal use only.** Never share your API key publicly. Never deploy a version of this app with a hardcoded API key.

---

## ✏️ How to Customize Rules

Edit `data.js`. Each rule follows this structure:

```js
{
  id: 1,                          // Unique number
  title: "Each vs Every",         // Rule name
  explanation: "Both take...",    // Grammar explanation
  quiz: [
    {
      question: "Choose correct:", // Quiz question
      options: [                   // 4 options
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      answer: 1                    // 0-indexed correct answer (1 = Option B)
    }
  ]
}
```

**Tips:**
- Keep `id` values unique
- Add 2–4 quiz questions per rule for best experience
- `answer` is **0-indexed** (0 = first option, 1 = second, etc.)

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `/` or `⌘K` | Focus search bar |
| `D` | Toggle dark mode |
| `1` `2` `3` `4` | Select quiz option |
| `→` | Next question (after answering) |
| `Esc` | Close modal / search |

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, glassmorphism, animations, grid/flexbox
- **Vanilla JS (ES6+)** — no frameworks, no build step
- **localStorage** — all progress saved client-side
- **OpenAI API** (optional) — AI-powered explanations
- **Google Fonts** — Syne + DM Sans

---

## 📱 Browser Support

Works on all modern browsers:
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile Chrome & Safari

---

Built with ❤️ for serious English grammar learners.
