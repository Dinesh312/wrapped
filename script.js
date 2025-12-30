let currentSlide = 1;
const totalSlides = 12;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const replayBtn = document.getElementById("replayBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
const heartsContainer = document.getElementById("heartsContainer");

// Initialize
function init() {
    updateSlide();
    setupPhotoViewer();
    createFallingHearts();
    setupMusicPlayer();
    addSparkles();
}

// Create falling hearts animation
function createFallingHearts() {
    const heartSymbols = ["💛", "💗", "💖", "💝", "💕"];
    const numberOfHearts = 15;

    for (let i = 0; i < numberOfHearts; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent =
            heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${15 + Math.random() * 10}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        heart.style.fontSize = `${15 + Math.random() * 15}px`;
        heartsContainer.appendChild(heart);
    }
}

// Add sparkle decorations to slides
function addSparkles() {
    slides.forEach((slide) => {
        const sparkleSymbols = ["✨", "⭐", "💫", "🌟"];
        const numberOfSparkles = 4;

        for (let i = 0; i < numberOfSparkles; i++) {
            const sparkle = document.createElement("div");
            sparkle.className = "sparkle";
            sparkle.textContent =
                sparkleSymbols[
                    Math.floor(Math.random() * sparkleSymbols.length)
                ];
            sparkle.style.top = `${10 + Math.random() * 80}%`;
            sparkle.style.left = `${10 + Math.random() * 80}%`;
            sparkle.style.fontSize = `${20 + Math.random() * 20}px`;
            sparkle.style.animationDelay = `${Math.random() * 3}s`;
            slide.appendChild(sparkle);
        }
    });
}

// Music Player
function setupMusicPlayer() {
    let isPlaying = false;

    // Auto-play music on page load
    bgMusic
        .play()
        .then(() => {
            isPlaying = true;
            musicBtn.classList.add("playing");
            musicBtn.textContent = "🎶";
        })
        .catch((err) => {
            console.log("Auto-play failed (browser policy):", err);
            // Auto-play failed, user will need to click the button
        });

    musicBtn.addEventListener("click", () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove("playing");
            musicBtn.textContent = "🎵";
        } else {
            bgMusic
                .play()
                .catch((err) => console.log("Audio play failed:", err));
            musicBtn.classList.add("playing");
            musicBtn.textContent = "🎶";
        }
        isPlaying = !isPlaying;
    });
}

// Next slide
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

// Previous slide
function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

// Go to specific slide
function goToSlide(slideNumber) {
    currentSlide = slideNumber;
    updateSlide();
}

// Update slide display
function updateSlide() {
    slides.forEach((slide, index) => {
        const slideNumber = index + 1;
        slide.classList.remove("active", "prev");

        if (slideNumber === currentSlide) {
            slide.classList.add("active");
        } else if (slideNumber < currentSlide) {
            slide.classList.add("prev");
        }
    });

    // Update dots
    dots.forEach((dot, index) => {
        const dotNumber = index + 1;
        if (dotNumber === currentSlide) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });

    // Update navigation buttons visibility
    prevBtn.style.opacity = currentSlide === 1 ? "0.3" : "1";
    prevBtn.style.pointerEvents = currentSlide === 1 ? "none" : "auto";
    nextBtn.style.opacity = currentSlide === totalSlides ? "0.3" : "1";
    nextBtn.style.pointerEvents =
        currentSlide === totalSlides ? "none" : "auto";
}

// Replay functionality
function replay() {
    currentSlide = 1;
    updateSlide();
}

// Event listeners for click navigation
slides.forEach((slide, index) => {
    slide.addEventListener("click", (e) => {
        // Don't trigger if clicking on replay button or images
        if (
            e.target.id !== "replayBtn" &&
            !e.target.closest("#replayBtn") &&
            e.target.tagName !== "IMG"
        ) {
            nextSlide();
        }
    });
});

// Event listeners for dots
dots.forEach((dot, index) => {
    dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goToSlide(index + 1);
    });
});

// Replay button
replayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    replay();
});

// Navigation buttons
prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    prevSlide();
});

nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    nextSlide();
});

// Photo Viewer
function setupPhotoViewer() {
    // Add click event to all photo grid images
    const photoImages = document.querySelectorAll(".photo-grid img");
    photoImages.forEach((img) => {
        img.addEventListener("click", (e) => {
            e.stopPropagation();
            openPhotoViewer(img.src);
        });
    });
}

function openPhotoViewer(imageSrc) {
    viewerImage.src = imageSrc;
    photoViewer.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closePhotoViewer() {
    photoViewer.classList.remove("active");
    document.body.style.overflow = "";
}

closeViewer.addEventListener("click", (e) => {
    e.stopPropagation();
    closePhotoViewer();
});

photoViewer.addEventListener("click", (e) => {
    if (e.target === photoViewer) {
        closePhotoViewer();
    }
});

// Close viewer with Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && photoViewer.classList.contains("active")) {
        closePhotoViewer();
    }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
    } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
    } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(1);
    } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(totalSlides);
    }
});

// Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            nextSlide();
        } else {
            // Swipe right - previous slide
            prevSlide();
        }
    }
}

// Initialize on load
init();
