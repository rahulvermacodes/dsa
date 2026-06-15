# DSA Learning Hub

A beautiful GitHub Pages website that turns curated conversations into rich, interactive learning pages for Data Structures & Algorithms.

## 🌐 Live Site

Visit: `https://rahulvermacodes.github.io/dsa`

## 📚 Topics

| Topic | Status |
|-------|--------|
| [Binary Search for Beginners](./binary-search/) | ✅ Live |
| Trees & Recursion | 🔜 Coming Soon |
| Dynamic Programming | 🔜 Coming Soon |
| Graphs | 🔜 Coming Soon |

## 🚀 Setup for GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set Source to **Deploy from branch → main → / (root)**
4. Your site will be live at `https://[username].github.io/dsa`

## ➕ Adding a New Topic

1. Create a new folder: `topic-name/`
2. Add `index.html` (use `binary-search/index.html` as template)
3. Add a card in `index.html`'s topics grid
4. Push to GitHub

## 📁 Structure

```
dsa/
├── index.html              ← Landing page
├── assets/
│   ├── css/
│   │   ├── main.css        ← Shared styles
│   │   └── chapter.css     ← Chapter page styles
│   └── js/
│       ├── main.js         ← Homepage JS
│       └── chapter.js      ← Chapter page JS
├── binary-search/
│   └── index.html          ← Binary Search topic page
└── README.md
```
