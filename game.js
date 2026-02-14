const bg = document.getElementById("bg");
const raceBtn = document.getElementById("raceBtn");
const hint = document.getElementById("hint");

// Start video (muted) immediately
bg.play().catch(()=>{});

// First user interaction -> unmute + ensure play
function unlockAudio() {
  bg.muted = false;
  bg.volume = 1.0;
  bg.play().catch(()=>{});
  hint.textContent = "Sound enabled ✅";
  window.removeEventListener("pointerdown", unlockAudio);
}
window.addEventListener("pointerdown", unlockAudio, { once: true });

// RACE button (for now just a fake “enter” feel)
raceBtn.addEventListener("click", () => {
  // later: redirect to main game page
  hint.textContent = "Launch soon 🔥";
});
