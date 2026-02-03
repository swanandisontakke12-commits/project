const gameArea = document.getElementById("gameArea");

const messages = [
  "Breathe in... breathe out 🌬️",
  "You are doing great 💚",
  "Relax your shoulders 😌",
  "Everything is okay 🌸",
  "Stay calm and present 🍃"
];

function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

  bubble.style.left = Math.random() * 90 + "%";
  bubble.style.top = Math.random() * 70 + "%";

  bubble.addEventListener("click", () => {
    alert(messages[Math.floor(Math.random() * messages.length)]);
    bubble.remove();
  });

  gameArea.appendChild(bubble);

  setTimeout(() => {
    bubble.remove();
  }, 15000);
}

// Create bubbles slowly
setInterval(createBubble, 2000);