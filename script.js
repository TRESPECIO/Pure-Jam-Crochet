const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
const themeBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// --- DARK MODE LOGIC ---
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    themeBtn.textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
});

themeBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeBtn.textContent = newTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
});


// --- MUSIC LOGIC (MANUAL PLAY + RESUME) ---
window.addEventListener('load', () => {
    const savedTime = localStorage.getItem('musicTime');
    if (savedTime) {
        bgMusic.currentTime = parseFloat(savedTime);
    }
});

bgMusic.ontimeupdate = () => {
    localStorage.setItem('musicTime', bgMusic.currentTime);
};

musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.textContent = "Pause Music";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "Play Music";
    }
});