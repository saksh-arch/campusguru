let msgCount = 0;

// LOGIN
function login() {
  const name = document.getElementById("username").value.trim();
  if (!name) return;

  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("sidebar").classList.remove("hidden");
  document.getElementById("mainUI").classList.remove("hidden");
  document.getElementById("userNameLabel").textContent = name;

  addBubble(`Welcome ${name}! I am Campus Guru. How can I help you?`, "bot");
}

// SEND CHAT
function sendChat() {
  const input = document.getElementById("msgInput");
  const text = input.value.trim();
  if (!text) return;

  addBubble(text, "user");
  input.value = "";
  showTyping();

  fetch("http://127.0.0.1:5000/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text })
  })
    .then(res => res.json())
    .then(data => {
      hideTyping();
      addBubble(data.response, "bot");
    })
    .catch(() => {
      hideTyping();
      addBubble("Server not responding. Please try again.", "bot");
    });
}

// QUICK BUTTONS
function quickAsk(text) {
  document.getElementById("msgInput").value = text;
  sendChat();
}

// MESSAGE RENDER (FIXED)
function addBubble(text, who) {
  const box = document.getElementById("chatBox");

  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

  if (who === "user") {
    bubble.classList.add("user");
  } else {
    bubble.classList.add("bot");
  }

  bubble.textContent = text;
  box.appendChild(bubble);

  msgCount++;
  box.scrollTop = box.scrollHeight;
}

// TYPING INDICATOR
function showTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.classList.remove("hidden");
}

function hideTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.classList.add("hidden");
}

// ENTER KEY SUPPORT
function handleKeyPress(e) {
  if (e.key === "Enter") sendChat();
}

// VOICE INPUT
function startVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Voice not supported");
    return;
  }

  const rec = new SpeechRecognition();
  rec.lang = "en-IN";
  rec.start();

  rec.onresult = e => {
    document.getElementById("msgInput").value = e.results[0][0].transcript;
  };
}
