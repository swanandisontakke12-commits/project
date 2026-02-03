/* =========================
   CHARACTER DEFINITIONS
========================= */

const characters = {
  baymax: {
    name: "Baymax",
    image: "baymax.jpg",
    intro: "Hi, I’m Baymax. I am here to help you feel better."
  },
  anya: {
    name: "Anya",
    image: "anya.jpg",
    intro: "Hi! I’m Anya. You can talk to me about anything."
  },
  toothless: {
    name: "Toothless",
    image: "toothless.jpg",
    intro: "Hey, I’m Toothless. I’ll stay with you while you talk."
  },
  jerry: {
    name: "Jerry",
    image: "jerry.jpg",
    intro: "Hi, I’m Jerry. Let’s figure things out together."
  }
};

/* =========================
   GLOBAL STATE
========================= */

let selectedCharacter = null;
let conversationState = null;

/* =========================
   CHARACTER SELECTION
========================= */

function selectCharacter(characterKey) {
  selectedCharacter = characters[characterKey];

  // Update header name & image
  document.querySelector(".chat-header h3").innerText =
    selectedCharacter.name;

  document.querySelector(".chat-header img").src =
    selectedCharacter.image;

  // Hide character selection screen
  document.getElementById("characterSelect").style.display = "none";

  // Show chat box
  document.getElementById("chatBox").classList.remove("hidden");

  // Start chat
  addBotMessage(selectedCharacter.intro);
}

/* =========================
   SEND MESSAGE HANDLER
========================= */

function sendMessage() {
  if (!selectedCharacter) return;

  const input = document.getElementById("userInput");
  const text = input.value.trim();

  if (text === "") return;

  addUserMessage(text);
  input.value = "";

  setTimeout(() => {
    const reply = generateReply(text);
    addBotMessage(reply);
  }, 700);
}

/* =========================
   STATE-BASED + KEYWORD LOGIC
========================= */

function generateReply(userText) {
  const text = userText.toLowerCase();

  /* ===== VENTING MODE ===== */
  if (conversationState === "venting") {
    conversationState = null;
    return "Thank you for sharing that with me. That sounds really difficult.";
  }

  /* ===== WAITING FOR YES / NO ===== */
  if (conversationState === "awaitingConsent") {
    if (text.includes("yes")) {
      conversationState = "venting";
      return "You can share here how you feel. I’m listening.";
    }

    if (text.includes("no")) {
      conversationState = null;
      return "That’s okay. Is there anything else you’d like to talk about?";
    }

    return "You can reply with yes or no whenever you’re ready.";
  }

  /* ===== KEYWORD TRIGGERS ===== */
  if (text.includes("sad")) {
    conversationState = "awaitingConsent";
    return "I’m sorry you’re feeling this way. Do you want to vent it?";
  }

  if (text.includes("depressed")) {
    conversationState = "awaitingConsent";
    return "That sounds really heavy. Would you like to talk about it?";
  }

  if (text.includes("stress")) {
    conversationState = "awaitingConsent";
    return "Stress can be overwhelming. Do you want to share what’s causing it?";
  }

  if (text.includes("anxious")) {
    conversationState = "awaitingConsent";
    return "Anxiety can be tough. Would talking about it help?";
  }

  if (text.includes("tired")) {
    conversationState = "awaitingConsent";
    return "That sounds exhausting. Do you want to talk about it?";
  }

  if (text.includes("happy")) {
    return "That’s nice to hear 😊 What made you feel happy today?";
  }

  return "I’m here with you. Tell me more.";
}

/* =========================
   MESSAGE RENDERING
========================= */

function addUserMessage(text) {
  addMessage(text, "user");
}

function addBotMessage(text) {
  addMessage(text, "bot");
}

function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}`;
  messageDiv.innerText = text;

  const chatMessages = document.getElementById("chatMessages");
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
