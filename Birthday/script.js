const memoryMoments = [
  {
    label: "Memory 01",
    title: "Moonlight Portrait",
    note: "A dreamy anime-style frame with soft eyes and midnight hair.",
    src: "",
    palette: {
      bgA: "#ffd8e7",
      bgB: "#fff7fb",
      hair: "#4c2b48",
      accent: "#ff8fb0",
      ribbon: "#f26d8d",
      eye: "#47314e",
      outfit: "#fffafb"
    }
  },
  {
    label: "Memory 02",
    title: "Cherry Soda Smile",
    note: "Bright blush tones, sparkly energy, and a playful little grin.",
    src: "",
    palette: {
      bgA: "#ffe3ea",
      bgB: "#fff9fc",
      hair: "#6b3550",
      accent: "#ffb2c6",
      ribbon: "#f88cab",
      eye: "#533142",
      outfit: "#fff7fb"
    }
  },
  {
    label: "Memory 03",
    title: "Golden Hour Gaze",
    note: "Warm sunset colors and a calm expression that feels cinematic.",
    src: "",
    palette: {
      bgA: "#ffe2d3",
      bgB: "#fff8f3",
      hair: "#7b4c3d",
      accent: "#ffbf9b",
      ribbon: "#ff9d7b",
      eye: "#5a3b34",
      outfit: "#fff8f2"
    }
  },
  {
    label: "Memory 04",
    title: "Petal Breeze",
    note: "Soft pastel tones with a ribbon detail and a springtime mood.",
    src: "",
    palette: {
      bgA: "#ffe8f0",
      bgB: "#fff9fb",
      hair: "#5d3b63",
      accent: "#d9b5ff",
      ribbon: "#b78cff",
      eye: "#4a3657",
      outfit: "#fff9ff"
    }
  },
  {
    label: "Memory 05",
    title: "Starry Wink",
    note: "A slightly bolder portrait with deeper contrast and sparkly charm.",
    src: "",
    palette: {
      bgA: "#ffd8e2",
      bgB: "#fff7fa",
      hair: "#2f2c49",
      accent: "#8fa8ff",
      ribbon: "#6e82ff",
      eye: "#2f2b45",
      outfit: "#f9fbff"
    }
  },
  {
    label: "Memory 06",
    title: "Rose Daydream",
    note: "The softest frame in the set, made for the calmest kind of memory.",
    src: "",
    palette: {
      bgA: "#ffe6ef",
      bgB: "#fffafb",
      hair: "#85546d",
      accent: "#ffc2d6",
      ribbon: "#ff9ebc",
      eye: "#5a3d4b",
      outfit: "#fff9fb"
    }
  }
];

const lyricLines = [
  {
    line: "Sambhaal ke rakha wo phool mera tu",
    echo: ""
  },
    
  {
    line: "Meri shayari mein zaroor raha tu",
    echo: ""
  },
  {
    line: "Jo aankhon mein pyaari si duniya basaayi",
    echo: ""
  },
  {
    line: "Wo duniya bhi tha tu, wo lamha bhi tha tu",
    echo: ""
  },
  {
    line: "Haan, lagte hain mujhko ye kisse sataane",
    echo: ""
  },
  {
    line: "Deta na dil mera tujhko bhulaane",
    echo: ""
  },
  {
    line: "Adhoore se vaade, adhoori si raatein",
    echo: ""
  },
  {
    line: "Ab hisse mein daakhil mere bas wo yaadein",
    echo: ""
  }
];

const screens = {
  selection: document.getElementById("selection-screen"),
  birthday: document.getElementById("birthday-screen"),
  note: document.getElementById("note-screen")
};

const viewButtons = document.querySelectorAll("[data-target]");
const cakeButton = document.getElementById("cake-button");
const cakeStatus = document.getElementById("cake-status");
const memoryGrid = document.getElementById("memory-grid");
const memoryUploadTrigger = document.getElementById("memory-upload-trigger");
const memoryUploadInput = document.getElementById("memory-upload");
const memoryUploadSingleInput = document.getElementById("memory-upload-single");
const clearMemoriesButton = document.getElementById("clear-memories");
const memoryUploadStatus = document.getElementById("memory-upload-status");
const lyricTrack = document.getElementById("lyric-track");
const lyricProgressFill = document.getElementById("lyric-progress-fill");
const birthdayAudio = document.getElementById("birthday-audio");
const noteAudio = document.getElementById("note-audio");
const openLetterButton = document.getElementById("open-letter");
const memoryModal = document.getElementById("memory-modal");
const memoryModalImage = document.getElementById("memory-modal-image");
const memoryModalTitle = document.getElementById("memory-modal-title");
const memoryModalNote = document.getElementById("memory-modal-note");
const letterModal = document.getElementById("letter-modal");
const confettiLayer = document.getElementById("confetti-layer");
const petalLayer = document.getElementById("petal-layer");
const announcement = document.getElementById("announcement");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lyricIndex = 0;
let lyricTimer = null;
let cakeCelebrated = false;
let activeMemorySlot = null;
let birthdayEntryTimer = null;
let cakeAnimationTimer = null;

function createPortraitSource(memory) {
  const { bgA, bgB, hair, accent, ribbon, eye, outfit } = memory.palette;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="${memory.title}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgA}" />
          <stop offset="100%" stop-color="${bgB}" />
        </linearGradient>
        <linearGradient id="dress" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${outfit}" />
          <stop offset="100%" stop-color="#ece4ef" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" rx="48" fill="url(#bg)"/>
      <circle cx="650" cy="190" r="120" fill="rgba(255,255,255,0.4)"/>
      <circle cx="150" cy="230" r="84" fill="rgba(255,255,255,0.24)"/>
      <ellipse cx="400" cy="790" rx="200" ry="120" fill="rgba(255,255,255,0.14)"/>
      <ellipse cx="400" cy="405" rx="156" ry="184" fill="#ffe6d9"/>
      <path d="M250 396 C248 246 326 182 402 182 C492 182 556 246 552 388 C536 314 488 266 404 264 C318 266 270 324 250 396 Z" fill="${hair}"/>
      <path d="M274 412 C262 544 320 628 400 628 C480 628 540 544 526 412 C494 448 460 464 400 464 C342 464 308 446 274 412 Z" fill="${hair}" opacity="0.96"/>
      <path d="M222 874 C244 744 314 674 400 674 C486 674 556 744 578 874 Z" fill="url(#dress)"/>
      <ellipse cx="336" cy="430" rx="30" ry="18" fill="#fff"/>
      <ellipse cx="464" cy="430" rx="30" ry="18" fill="#fff"/>
      <ellipse cx="336" cy="432" rx="14" ry="16" fill="${eye}"/>
      <ellipse cx="464" cy="432" rx="14" ry="16" fill="${eye}"/>
      <circle cx="330" cy="426" r="4" fill="#fff"/>
      <circle cx="458" cy="426" r="4" fill="#fff"/>
      <path d="M388 468 Q400 480 412 468" fill="none" stroke="#d08c98" stroke-width="5" stroke-linecap="round"/>
      <path d="M366 516 C388 532 412 532 434 516" fill="none" stroke="#915261" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="286" cy="474" rx="28" ry="16" fill="rgba(255,166,192,0.42)"/>
      <ellipse cx="514" cy="474" rx="28" ry="16" fill="rgba(255,166,192,0.42)"/>
      <path d="M514 302 C536 280 572 280 588 306 C570 324 536 330 514 302 Z" fill="${ribbon}"/>
      <circle cx="542" cy="304" r="14" fill="#fff5f8"/>
      <path d="M536 296 C576 304 618 346 620 396 C584 390 548 360 536 296 Z" fill="${accent}" opacity="0.72"/>
      <text x="400" y="930" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#6f3752">${memory.title}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

memoryMoments.forEach((memory) => {
  memory.customImage = Boolean(memory.src);
  if (!memory.src) {
    memory.src = createPortraitSource(memory);
  }
});

function buildMemoryCards() {
  const cards = memoryMoments.map((memory, index) => {
    const card = document.createElement("article");
    const uploadLabel = memory.customImage ? "Change Image" : "Upload Image";

    card.className = "memory-card";
    card.innerHTML = `
      <button type="button" class="memory-preview" data-preview-index="${index}" aria-label="Open ${memory.title}">
        <div class="memory-frame">
          <img src="${memory.src}" alt="${memory.title}">
        </div>
        <div class="memory-copy">
          <span class="memory-label">${memory.label}</span>
          <h4 class="memory-title">${memory.title}</h4>
          <p class="memory-note">${memory.note}</p>
        </div>
      </button>
      <div class="memory-actions">
        <button type="button" class="memory-upload-button" data-upload-slot="${index}">${uploadLabel}</button>
      </div>
    `;

    return card;
  });

  memoryGrid.replaceChildren(...cards);
}

function buildLyrics() {
  const lines = lyricLines.map((item, index) => {
    const line = document.createElement("div");
    line.className = index === 0 ? "lyric-line is-active" : "lyric-line";
    line.innerHTML = `<strong>${item.line}</strong><span>${item.echo}</span>`;
    return line;
  });

  lyricTrack.replaceChildren(...lines);
  updateLyricProgress(0);
}

function updateLyricProgress(index) {
  const percentage = ((index + 1) / lyricLines.length) * 100;
  lyricProgressFill.style.width = `${percentage}%`;
}

function setMemoryUploadStatus(message) {
  memoryUploadStatus.textContent = message;
  announcement.textContent = message;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string" && reader.result) {
        resolve(reader.result);
        return;
      }

      reject(new Error(`Unable to read ${file.name}.`));
    };

    reader.onerror = () => {
      reject(new Error(`Unable to read ${file.name}.`));
    };

    reader.readAsDataURL(file);
  });
}

async function replaceMemoryImage(index, file) {
  if (!file || !file.type.startsWith("image/")) {
    setMemoryUploadStatus("Please choose an image file.");
    return;
  }

  const memory = memoryMoments[index];
  if (!memory) {
    return;
  }

  memory.src = await readFileAsDataUrl(file);
  memory.customImage = true;
  buildMemoryCards();
  setMemoryUploadStatus(`${memory.label} updated with your uploaded image.`);
}

async function uploadMemoryBatch(fileList) {
  const imageFiles = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
  if (!imageFiles.length) {
    setMemoryUploadStatus("Please choose image files for the gallery.");
    return;
  }

  const limitedFiles = imageFiles.slice(0, memoryMoments.length);
  const uploadedImages = await Promise.all(limitedFiles.map((file) => readFileAsDataUrl(file)));

  uploadedImages.forEach((src, index) => {
    memoryMoments[index].src = src;
    memoryMoments[index].customImage = true;
  });

  buildMemoryCards();

  if (imageFiles.length > memoryMoments.length) {
    setMemoryUploadStatus("Uploaded the first 6 images. Extra files were ignored.");
    return;
  }

  setMemoryUploadStatus(`${limitedFiles.length} image${limitedFiles.length === 1 ? "" : "s"} uploaded to the gallery.`);
}

function resetMemoryGallery() {
  memoryMoments.forEach((memory) => {
    memory.src = createPortraitSource(memory);
    memory.customImage = false;
  });

  buildMemoryCards();
  setMemoryUploadStatus("Gallery reset. You can upload up to six new images again.");
}

function highlightLyric(index) {
  const lines = lyricTrack.querySelectorAll(".lyric-line");
  lines.forEach((line, lineIndex) => {
    line.classList.toggle("is-active", lineIndex === index);
  });

  const activeLine = lines[index];
  if (activeLine) {
    activeLine.scrollIntoView({ block: "center", behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  updateLyricProgress(index);
}

function startLyrics() {
  if (lyricTimer) {
    return;
  }

  lyricIndex = 0;
  highlightLyric(lyricIndex);
  lyricTimer = window.setInterval(() => {
    lyricIndex = (lyricIndex + 1) % lyricLines.length;
    highlightLyric(lyricIndex);
  }, 2200);
}

function stopLyrics() {
  if (!lyricTimer) {
    return;
  }

  window.clearInterval(lyricTimer);
  lyricTimer = null;
}

function playBirthdayAudio() {
  if (!birthdayAudio) {
    return;
  }

  birthdayAudio.volume = 0.55;
  const playPromise = birthdayAudio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function stopBirthdayAudio() {
  if (!birthdayAudio) {
    return;
  }

  birthdayAudio.pause();
  birthdayAudio.currentTime = 0;
}

function playNoteAudio() {
  if (!noteAudio) {
    return;
  }

  noteAudio.volume = 0.45;
  const playPromise = noteAudio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function stopNoteAudio() {
  if (!noteAudio) {
    return;
  }

  noteAudio.pause();
  noteAudio.currentTime = 0;
}

function resetCakeExperience() {
  if (!cakeButton || !cakeStatus) {
    return;
  }

  cakeCelebrated = false;
  cakeButton.classList.remove("is-celebrated", "is-launching");
  cakeStatus.textContent = "Tap the cake to blow out the candles and release confetti and flower petals.";
}

function triggerCakeAnimation() {
  if (!cakeButton || prefersReducedMotion) {
    return;
  }

  window.clearTimeout(cakeAnimationTimer);
  cakeButton.classList.remove("is-launching");
  void cakeButton.offsetWidth;
  cakeButton.classList.add("is-launching");

  cakeAnimationTimer = window.setTimeout(() => {
    cakeButton.classList.remove("is-launching");
  }, 900);
}

function triggerBirthdayEntrance() {
  const birthdayScreen = screens.birthday;
  if (!birthdayScreen) {
    return;
  }

  window.clearTimeout(birthdayEntryTimer);
  birthdayScreen.classList.remove("is-entering");

  if (!prefersReducedMotion) {
    void birthdayScreen.offsetWidth;
    birthdayScreen.classList.add("is-entering");
    birthdayEntryTimer = window.setTimeout(() => {
      birthdayScreen.classList.remove("is-entering");
    }, 1200);
  }

  triggerCakeAnimation();
  launchCelebration();
}
function setView(view) {
  if (!screens[view]) {
    return;
  }

  Object.entries(screens).forEach(([name, screen]) => {
    const isActive = name === view;
    screen.hidden = !isActive;
    screen.classList.toggle("is-active", isActive);
  });

  document.body.dataset.view = view;

  if (view === "birthday") {
    stopLyrics();
    stopNoteAudio();
    resetCakeExperience();
    playBirthdayAudio();
    triggerBirthdayEntrance();
  } else if (view === "note") {
    stopBirthdayAudio();
    startLyrics();
    playNoteAudio();
  } else {
    stopLyrics();
    stopNoteAudio();
    stopBirthdayAudio();
  }

  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  announcement.textContent = `${view} section opened.`;
}
function openMemoryModal(index) {
  const memory = memoryMoments[index];
  if (!memory) {
    return;
  }

  memoryModalImage.src = memory.src;
  memoryModalImage.alt = memory.title;
  memoryModalTitle.textContent = memory.title;
  memoryModalNote.textContent = memory.note;
  memoryModal.hidden = false;
  announcement.textContent = `${memory.title} opened.`;
}

function closeModal(modal) {
  modal.hidden = true;
}

function launchCelebration() {
  const compactViewport = window.matchMedia("(max-width: 720px)").matches;
  const confettiCount = compactViewport ? 42 : 78;
  const petalCount = compactViewport ? 20 : 36;
  const confettiColors = ["#ff7ea3", "#ffb6c1", "#ffe4ec", "#fff8fb", "#f26d8d", "#ffd7e2"];
  const createdPieces = [];

  for (let index = 0; index < confettiCount; index += 1) {
    const piece = document.createElement("span");
    const size = (Math.random() * 8) + 7;
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * 1.7}px`;
    piece.style.background = confettiColors[index % confettiColors.length];
    piece.style.borderRadius = index % 3 === 0 ? "999px" : "0.3rem";
    piece.style.animationDuration = `${1800 + (Math.random() * 1000)}ms`;
    piece.style.animationDelay = `${Math.random() * 220}ms`;
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 20}vw`);
    piece.style.setProperty("--rot", `${(Math.random() * 1000) - 500}deg`);
    confettiLayer.appendChild(piece);
    createdPieces.push(piece);
  }

  for (let index = 0; index < petalCount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal-piece";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.animationDuration = `${2300 + (Math.random() * 1000)}ms`;
    petal.style.animationDelay = `${Math.random() * 260}ms`;
    petal.style.setProperty("--dx", `${(Math.random() - 0.5) * 16}vw`);
    petal.style.setProperty("--rot", `${(Math.random() * 900) - 450}deg`);
    petalLayer.appendChild(petal);
    createdPieces.push(petal);
  }

  window.setTimeout(() => {
    createdPieces.forEach((piece) => piece.remove());
  }, 3600);
}

function celebrateCake() {
  triggerCakeAnimation();
  cakeButton.classList.add("is-celebrated");
  launchCelebration();

  if (!cakeCelebrated) {
    cakeCelebrated = true;
    cakeStatus.textContent = "Wish made. Candles out. Confetti everywhere. The page understood the assignment.";
    announcement.textContent = "Cake celebrated. Confetti and petals launched.";
  } else {
    cakeStatus.textContent = "Another celebratory shower, because one round was never enough.";
  }
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setView(button.dataset.target);
  });
});

cakeButton.addEventListener("click", celebrateCake);

memoryGrid.addEventListener("click", (event) => {
  const uploadButton = event.target.closest(".memory-upload-button");
  if (uploadButton) {
    activeMemorySlot = Number(uploadButton.dataset.uploadSlot);
    memoryUploadSingleInput.value = "";
    memoryUploadSingleInput.click();
    return;
  }

  const previewButton = event.target.closest(".memory-preview");
  if (!previewButton) {
    return;
  }

  openMemoryModal(Number(previewButton.dataset.previewIndex));
});

openLetterButton.addEventListener("click", () => {
  letterModal.hidden = false;
  announcement.textContent = "Special letter opened.";
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.getElementById(button.dataset.close);
    if (modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal(memoryModal);
    closeModal(letterModal);
  }
});

memoryUploadTrigger.addEventListener("click", () => {
  memoryUploadInput.value = "";
  memoryUploadInput.click();
});

memoryUploadInput.addEventListener("change", async (event) => {
  try {
    await uploadMemoryBatch(event.target.files);
  } catch (error) {
    setMemoryUploadStatus("The selected images could not be uploaded.");
  } finally {
    event.target.value = "";
  }
});

memoryUploadSingleInput.addEventListener("change", async (event) => {
  try {
    const [file] = event.target.files;
    if (activeMemorySlot === null || !file) {
      return;
    }

    await replaceMemoryImage(activeMemorySlot, file);
  } catch (error) {
    setMemoryUploadStatus("The selected image could not be uploaded.");
  } finally {
    activeMemorySlot = null;
    event.target.value = "";
  }
});


clearMemoriesButton.addEventListener("click", resetMemoryGallery);

buildMemoryCards();
buildLyrics();





