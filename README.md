# 💛 You & I Wrapped 2026

A beautiful, cute, and adorable Spotify-style wrapped site for your girlfriend!

## ✨ Features

-   🎨 **Yellow pixelated hearts** falling slowly in the background
-   🌹 **Yellow roses** decorating every slide
-   ✨ **Sparkles** floating around for extra cuteness
-   🎵 **Background music** player with Ghibli-style music
-   🐱 **Oneko cat** following your cursor everywhere
-   📸 **Photo viewer** - click any photo to see it full-screen
-   🎪 **Collage-style** tilted photo layouts
-   🎨 **Purple-dark gradient** background for warmth
-   ⬅️➡️ **Navigation buttons** to move between slides

## 🎵 Adding Your Own Music

The site currently uses a placeholder relaxing soundtrack. To add your own Ghibli-style music:

### Option 1: Use a local file

1. Download your favorite Ghibli music (make sure you have rights to use it)
2. Save it in the same folder as your HTML file (e.g., `ghibli-music.mp3`)
3. Update the audio source in `index.html` (around line 220):
    ```html
    <audio id="bgMusic" loop>
        <source src="ghibli-music.mp3" type="audio/mpeg" />
    </audio>
    ```

### Option 2: Use a YouTube URL (requires conversion)

1. Find a Ghibli music video on YouTube
2. Convert it to MP3 using a service like:
    - youtube-to-mp3.org
    - ytmp3.cc
3. Follow Option 1 instructions

### Recommended Ghibli Songs:

-   "Merry-Go-Round of Life" (Howl's Moving Castle)
-   "One Summer's Day" (Spirited Away)
-   "The Path of Wind" (My Neighbor Totoro)
-   "Always With Me" (Spirited Away)

## 📸 Adding Your Photos

Replace the placeholder image sources in `index.html`:

```html
<!-- For Date 1 -->
<img src="date1-1.jpg" alt="Date 1 Photo 1" />
<img src="date1-2.jpg" alt="Date 1 Photo 2" />
<!-- ... and so on -->
```

Save your photos in the same folder with the corresponding names, or update the `src` attributes to match your file names.

## 🎨 Customizing

### Change Date Titles

Update the `<h3>` tags in each photo slide (slides 4-9):

```html
<h3 class="date-title">Our First Adventure</h3>
```

### Edit Text Content

-   **Slide 2**: Opening message (lines 29-32)
-   **Slide 10**: Closing message (lines 160-164)

## 🚀 How to Use

1. Open `index.html` in any modern web browser
2. Click anywhere or use arrow keys to navigate
3. Click the music button (🎵) to start/stop the music
4. Click on any photo to view it full-screen
5. Enjoy the cute cat following your cursor! 🐱

## 💝 Perfect For

-   Anniversary celebrations
-   Year-end reviews
-   Valentine's Day
-   Just showing your love anytime!

---

Made with 💛 and lots of cute animations!
