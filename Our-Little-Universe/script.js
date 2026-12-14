/* =========================================================
   OUR LITTLE UNIVERSE — PERSONALIZATION
   Edit the values in this section to customize your website.
   ========================================================= */

const CONFIG = {
  startDate: "2025-12-14T00:00:00+07:00",
  anniversaryDate: "2026-12-14",
  names: {
    you: "Raphiphat",
    partner: "Wiratchaphum"
  },
  // Put your music file in assets/music/ and enter its filename here.
  music: {
    title: "I Thought I Saw Your Face Today",
    artist: "She & Him ",
    file: "our-song.mp3", // Example: "our-song.mp3"
    note: "Add your song file to assets/music/ and update the file name in script.js."
  },
  // Edit these memories. Dates can be added to the label if you like.
  memories: [
    { title: "First Meeting", message: "เราพบกันครั้งแรกด้วยสาเหตุที่แปลกประหลาด ทักหากันเพราะคนแย่ๆคนหนึ่งที่สร้างปัญหาให้เรา" },
    { title: "First Conversation", message: "จากนั้นก็คุยระบายเรื่องที่ทุกข์ เลียแผลให้กันทั้งที่รู้จักกันไม่นานและไม่ใช่คู่รัก" },
    { title: "The Beginning", message: "และวันที่พี่รวบรวมความกล้า ตอบลคำถามที่น้องถามวันนั้น ความสัมพันธ์นี้ก็ได้เริ่มต้นขึ้น" },
    { title: "One Year Together", message: "ขอบคุณที่เป็นส่วนหนึ่งของจักรวาลของพี่ นี่คือเพียงจุดเริ่มต้นและมันจะตลอดไป" }
  ]
};

// Create a gentle star field.
const stars = document.getElementById("stars");
for (let i = 0; i < 175; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  star.style.animationDuration = `${2 + Math.random() * 4}s`;
  stars.appendChild(star);
}

// Live relationship counter. Uses Thailand time (UTC+7) for the start date.
function updateLoveCounter() {
  const start = new Date(CONFIG.startDate).getTime();
  const now = Date.now();
  const diff = now - start;

  if (diff < 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = id === "days" ? "0" : "00";
    });
    document.getElementById("counterCaption").textContent = "Our countdown is about to begin.";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  document.getElementById("days").textContent = Math.floor(totalSeconds / 86400);
  document.getElementById("hours").textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(totalSeconds % 60).padStart(2, "0");
}
updateLoveCounter();
setInterval(updateLoveCounter, 1000);

// Timeline memory popups.
const memoryModal = document.getElementById("memoryModal");
document.querySelectorAll("[data-memory]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("memoryTitle").textContent = button.dataset.memory;
    document.getElementById("memoryText").textContent = button.dataset.message;
    memoryModal.classList.add("active");
  });
});
function closeMemoryModal() { memoryModal.classList.remove("active"); }
document.getElementById("closeMemory").addEventListener("click", closeMemoryModal);
memoryModal.addEventListener("click", e => { if (e.target === memoryModal) closeMemoryModal(); });

// Polaroid photo viewer.
const photoModal = document.getElementById("photoModal");
document.querySelectorAll(".polaroid").forEach(card => {
  card.addEventListener("click", () => {
    document.getElementById("expandedPhoto").src = card.dataset.photo;
    document.getElementById("photoCaption").textContent = card.dataset.caption;
    photoModal.classList.add("active");
  });
});
function closePhotoModal() { photoModal.classList.remove("active"); }
document.getElementById("closePhoto").addEventListener("click", closePhotoModal);
photoModal.addEventListener("click", e => { if (e.target === photoModal) closePhotoModal(); });

// Music player.
const audio = document.getElementById("audioPlayer");
const playButton = document.getElementById("playButton");
const record = document.querySelector(".record");
document.getElementById("songTitle").textContent = CONFIG.music.title;
document.getElementById("songArtist").textContent = CONFIG.music.artist;
document.getElementById("songNote").textContent = CONFIG.music.note;
if (CONFIG.music.file.trim()) {
  audio.src = `assets/cover/music/${CONFIG.music.file}`;
  document.getElementById("songNote").textContent = "A little melody, just for us.";
}
playButton.addEventListener("click", async () => {
  if (!audio.src) {
    document.getElementById("songNote").textContent = "Add a music filename in CONFIG.music.file in script.js first.";
    return;
  }
  if (audio.paused) {
    try { await audio.play(); } catch { document.getElementById("songNote").textContent = "The song could not be played. Check the file name and format."; }
  } else audio.pause();
});
audio.addEventListener("play", () => { playButton.textContent = "Ⅱ"; playButton.setAttribute("aria-label", "Pause song"); record.classList.add("playing"); });
audio.addEventListener("pause", () => { playButton.textContent = "▶"; playButton.setAttribute("aria-label", "Play song"); record.classList.remove("playing"); });
audio.addEventListener("timeupdate", () => {
  const current = audio.currentTime || 0;
  const duration = audio.duration || 0;
  document.getElementById("currentTime").textContent = formatTime(current);
  document.getElementById("duration").textContent = formatTime(duration);
  document.getElementById("progressFill").style.width = duration ? `${current / duration * 100}%` : "0%";
});
document.querySelector(".progress-track").addEventListener("click", e => {
  if (!audio.duration) return;
  const rect = e.currentTarget.getBoundingClientRect();
  audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
});
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// Open/close the letter.
const letterPaper = document.getElementById("letterPaper");
document.getElementById("openLetter").addEventListener("click", () => {
  letterPaper.classList.add("open");
  letterPaper.setAttribute("aria-hidden", "false");
  letterPaper.scrollIntoView({ behavior: "smooth", block: "center" });
});
document.getElementById("closeLetter").addEventListener("click", () => {
  letterPaper.classList.remove("open");
  letterPaper.setAttribute("aria-hidden", "true");
});

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

// Close dialogs with Escape.
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeMemoryModal();
    closePhotoModal();
  }
});
