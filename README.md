# 💛 You & I Wrapped Archive (2025 & 2026)

A collection of Spotify-style year-in-review sites organized by year:

- **`index.html`** — Year Picker hub linking to both editions
- **`2026/`** — Brand-new **Sunlit Colorful Zine / Scrapbook** edition
- **`2025/`** — Original dark-plum & gold 2025 edition (archived intact with all `2025/images/`)

## ✨ What's New in `2026/`

- 🎨 **Season-matched sunlit palettes** — Every month transitions into its own seasonal color mood (frosty Winter blues & rose, fresh Spring mint/sakura/buttercup, vibrant Summer turquoise/watermelon/gold, cozy Autumn ochre/maple/cinnamon, and festive December pine/cranberry)
- 🖼️ **12 monthly collage slides (6 photos each)** — Rotating across 6 distinct templates: Polaroid Pinboard, Washi-Tape Postcards, Editorial Magazine Spread, Gallery Frame Wall, Bento Storyboard, and 35mm Filmstrip Contact Sheet
- 🧱 **5×5 Honorable Mentions Quilt** — Interactive 25-photo grid with full-screen gallery lightbox (prev/next arrows + keyboard support)
- 🎵 **Built-in Web Audio API Soundtrack** — Two original looping tracks (*Sunlit Stroll* & *Starlight Waltz*) in `2026/music.js` that work 100% offline with zero external dependencies
- 🎉 **Interactive Confetti Finale** — Celebratory 2027 finale with confetti cannon & replay

## 📸 Swapping In Your 2026 Photos

All 2026 text, monthly titles, captions, and photo slots live in a single file: **`2026/data.js`**.

1. Place your new photos in `2026/images/jan/` … `dec/` and `2026/images/honorable/`
2. Replace the `placeholder(...)` calls and `caption` entries in `2026/data.js` with your real image paths (e.g., `"images/jan/photo1.jpg"`)

## 🎵 Using a Custom MP3 (Optional)

By default, `2026/music.js` synthesizes its own looping soundtrack. To use a local MP3 instead:

1. Save your audio file as `2026/music.mp3`
2. In `2026/data.js`, set `meta.customAudioUrl` to `"./music.mp3"`

## 🚀 Running Locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000/` for the Year Picker, `http://127.0.0.1:8000/2026/` for 2026, or `http://127.0.0.1:8000/2025/` for 2025.
