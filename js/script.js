const loader = document.querySelector(".page-loader");
const revealElements = document.querySelectorAll(".reveal");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const heroVideo = document.getElementById("heroVideo");

// Remove the opening loader once the page is ready.
window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("is-hidden"), 450);
});

// Native browser scroll-reveal system — no animation library required.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => observer.observe(element));

// Background music must normally start after a user interaction.
// musicToggle.addEventListener("click", async () => {
//   try {
//     if (music.paused) {
//       await music.play();
//       musicToggle.classList.add("is-playing");
//       musicLabel.textContent = "On";
//       musicToggle.setAttribute("aria-label", "Pause background music");
//     } else {
//       music.pause();
//       musicToggle.classList.remove("is-playing");
//       musicLabel.textContent = "Music";
//       musicToggle.setAttribute("aria-label", "Play background music");
//     }
//   } catch (error) {
//     musicLabel.textContent = "Add music";
//     console.warn("Music could not start:", error);
//   }
// });




// async function playBackgroundMusic() {
//   try {
//     await music.play();

//     musicToggle.classList.add("is-playing");
//     musicLabel.textContent = "On";
//     musicToggle.setAttribute("aria-label", "Pause background music");

//   } catch (error) {
//     console.log("Music playback is waiting for user interaction.");
//   }
// }

// // Attempt autoplay when the page loads
// playBackgroundMusic();

// // Retry when the visitor first interacts anywhere on the page
// document.addEventListener("click", playBackgroundMusic, { once: true });

// // Music toggle button
// musicToggle.addEventListener("click", async () => {
//   try {
//     if (music.paused) {
//       await playBackgroundMusic();
//     } else {
//       music.pause();
//       musicToggle.classList.remove("is-playing");
//       musicLabel.textContent = "Music";
//       musicToggle.setAttribute("aria-label", "Play background music");
//     }
//   } catch (error) {
//     console.warn("Music could not start:", error);
//   }
// });




// // If the real wedding video is not present yet, the CSS fallback remains visible.
// // Once wedding.mp4 is added, the browser will use it automatically.
// heroVideo.addEventListener("error", () => {
//   heroVideo.style.display = "none";
// });



async function playBackgroundMusic() {
  try {
    await music.play();

    musicToggle.classList.add("is-playing");
    musicLabel.textContent = "On";
    musicToggle.setAttribute("aria-label", "Pause background music");

    return true;
  } catch (error) {
    console.log("Music playback is waiting for user interaction.");
    return false;
  }
}

// Open the invitation and start the music
const invitationCover = document.getElementById("invitationCover");
const openInvitation = document.getElementById("openInvitation");

openInvitation.addEventListener("click", async () => {
  // Start music directly from the visitor's tap
  const musicStarted = playBackgroundMusic();

  // Begin opening the invitation
  invitationCover.classList.add("is-opening");
  document.body.classList.remove("invite-locked");
  document.documentElement.style.overflow = "";

  // Remove the cover after its fade-out animation
  setTimeout(() => {
    invitationCover.remove();
  }, 1000);

  await musicStarted;
});

// Existing music toggle
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await playBackgroundMusic();
  } else {
    music.pause();

    musicToggle.classList.remove("is-playing");
    musicLabel.textContent = "Music";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});



// Countdown.
const countdown = document.getElementById("countdown");
const targetDate = new Date(countdown.dataset.date).getTime();

function updateCountdown() {
  const difference = targetDate - Date.now();

  const days = Math.max(0, Math.floor(difference / 86400000));
  const hours = Math.max(0, Math.floor((difference / 3600000) % 24));
  const minutes = Math.max(0, Math.floor((difference / 60000) % 60));
  const seconds = Math.max(0, Math.floor((difference / 1000) % 60));

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
