const runBtn = document.getElementById("runBtn");
const exampleBtn = document.getElementById("exampleBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");
const topicInput = document.getElementById("topicInput");
const studentLevel = document.getElementById("studentLevel");
const statusBadge = document.getElementById("statusBadge");

const API_URL = "https://YOUR-CLOUDFLARE-WORKER-URL.workers.dev/api/chat";

const conversation = [
  {
    role: "system",
    content:
      "You are MathBot, a friendly AI math and JavaScript teacher. Teach step by step, use simple words, show examples, and end with one short practice task."
  }
];

function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;

  const name = document.createElement("span");
  name.className = "name";
  name.textContent = role === "teacher" ? "MathBot" : role === "student" ? "Student" : "System";

  const body = document.createElement("div");
  body.textContent = text;

  message.appendChild(name);
  message.appendChild(body);
  output.appendChild(message);
  output.scrollTop = output.scrollHeight;
}

function setStatus(text, connected = false) {
  statusBadge.textContent = text;
  statusBadge.style.borderColor = connected
    ? "rgba(34, 197, 94, 0.35)"
    : "rgba(239, 68, 68, 0.35)";
}

function clearOutput() {
  output.innerHTML = "";
  addMessage(
    "system",
    "Welcome to MathBot AI Teacher. Ask about JavaScript Math methods, numbers, algebra, or basic problem solving."
  );
}

function createPrompt() {
  const topic = topicInput.value.trim();
  const level = studentLevel.value;

  if (!topic) {
    return null;
  }

  return `Student level: ${level}. Teach this in a friendly, interactive way: ${topic}`;
}

async function askMathBot(customPrompt = null) {
  const prompt = customPrompt || createPrompt();

  if (!prompt) {
    addMessage("system", "Please enter a topic or question first.");
    return;
  }

  addMessage("student", prompt);
  conversation.push({ role: "user", content: prompt });

  const typingMessage = document.createElement("div");
  typingMessage.className = "message teacher typing";
  typingMessage.textContent = "MathBot is thinking...";
  output.appendChild(typingMessage);
  output.scrollTop = output.scrollHeight;

  runBtn.disabled = true;
  exampleBtn.disabled = true;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: conversation,
        mode: "teaching"
      })
    });

    const data = await response.json();
    typingMessage.remove();

    if (!response.ok) {
      throw new Error(data.error || "Request failed.");
    }

    const reply = data.reply || "I could not generate a lesson right now.";
    conversation.push({ role: "assistant", content: reply });
    addMessage("teacher", reply);
    setStatus("AI connected", true);
  } catch (error) {
    typingMessage.remove();
    addMessage(
      "system",
      "Backend not connected yet. Add your Cloudflare Worker URL inside script.js and deploy worker.js."
    );
    setStatus("Backend not connected", false);
    console.error(error);
  } finally {
    runBtn.disabled = false;
    exampleBtn.disabled = false;
  }
}

runBtn.addEventListener("click", () => askMathBot());

exampleBtn.addEventListener("click", () => {
  topicInput.value = "Teach me Math.random() like I am a beginner and give me 2 examples";
  askMathBot();
});

clearBtn.addEventListener("click", () => {
  conversation.length = 1;
  clearOutput();
});

clearOutput();
