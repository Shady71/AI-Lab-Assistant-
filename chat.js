// Frontend-only chatbot (mock mode) with localStorage persistence
const CHAT_STORAGE_KEY = 'labAssistantChat_v1';
let chatMessages = [];

function initChatbot() {
  const messagesEl = document.getElementById('chat-messages');
  const inputEl = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');

  if (!messagesEl || !inputEl || !sendBtn) return;

  // Load stored messages
  try {
    const stored = localStorage.getItem(CHAT_STORAGE_KEY);
    chatMessages = stored ? JSON.parse(stored) : [];
  } catch {
    chatMessages = [];
  }

  // Seed greeting if empty
  if (chatMessages.length === 0) {
    chatMessages.push({
      role: 'assistant',
      text: "Hey! I'm your lab assistant (frontend demo).\nAsk me anything — I can also guide you to the right tool.",
      ts: Date.now()
    });
    persistChat();
  }

  renderChat();

  // Send handlers
  sendBtn.addEventListener('click', () => sendChat());
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChat();
    }
  });
}

function persistChat() {
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatMessages));
  } catch {
    // ignore storage errors
  }
}

function renderChat() {
  const messagesEl = document.getElementById('chat-messages');
  if (!messagesEl) return;

  messagesEl.innerHTML = '';

  for (const msg of chatMessages) {
    const row = document.createElement('div');
    row.className = `chat-row ${msg.role}`;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = msg.text;

    const meta = document.createElement('div');
    meta.className = 'chat-meta';
    meta.textContent = formatTime(msg.ts);

    const wrap = document.createElement('div');
    wrap.appendChild(bubble);
    wrap.appendChild(meta);

    row.appendChild(wrap);
    messagesEl.appendChild(row);
  }

  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function formatTime(ts) {
  try {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function sendQuick(text) {
  const inputEl = document.getElementById('chat-input');
  if (!inputEl) return;
  inputEl.value = text;
  sendChat();
}

function clearChat() {
  chatMessages = [];
  localStorage.removeItem(CHAT_STORAGE_KEY);
  initChatbot(); // re-seed greeting + render
}

function sendChat() {
  const inputEl = document.getElementById('chat-input');
  if (!inputEl) return;

  const text = inputEl.value.trim();
  if (!text) return;

  chatMessages.push({ role: 'user', text, ts: Date.now() });
  inputEl.value = '';
  persistChat();
  renderChat();

  // Typing indicator
  const typingEl = addTypingIndicator();

  // Mock response delay
  setTimeout(() => {
    removeTypingIndicator(typingEl);

    const response = generateMockResponse(text);
    chatMessages.push({ role: 'assistant', text: response, ts: Date.now() });
    persistChat();
    renderChat();
  }, 700 + Math.random() * 500);
}

function addTypingIndicator() {
  const messagesEl = document.getElementById('chat-messages');
  if (!messagesEl) return null;

  const row = document.createElement('div');
  row.className = 'chat-row assistant';
  row.dataset.typing = '1';

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';

  const dots = document.createElement('div');
  dots.className = 'typing-dots';
  dots.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;

  bubble.appendChild(dots);
  row.appendChild(bubble);

  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  return row;
}

function removeTypingIndicator(rowEl) {
  if (rowEl && rowEl.parentNode) rowEl.parentNode.removeChild(rowEl);
}

function generateMockResponse(userText) {
  const t = userText.toLowerCase();

  // Tool routing suggestions
  if (t.includes('sequence') || t.includes('dna') || t.includes('rna') || t.includes('fasta')) {
    return [
      "This sounds like DNA/RNA work — try the **Sequence Cleaner** tool.",
      "Tip: it removes FASTA headers + invalid characters automatically.",
      "If you paste your sequence here and tell me DNA/RNA, I’ll guide you."
    ].join('\n');
  }

  if (t.includes('molecular') || t.includes('weight') || t.includes('peptide') || t.includes('protein')) {
    return [
      "For proteins/peptides, use the **Molecular Weight** tool.",
      "Tip: use single-letter amino acid codes (A, R, N, D, ...).",
      "Paste a sequence and I’ll explain the output."
    ].join('\n');
  }

  if (t.includes('convert') || t.includes('ml') || t.includes('µl') || t.includes('mm') || t.includes('celsius') || t.includes('kelvin')) {
    return [
      "That’s a conversion — the **Unit Converter** handles volume, mass, concentration, temperature, and length.",
      "Tell me: value + from-unit + to-unit (example: `2.5 mL to µL`)."
    ].join('\n');
  }

  if (t.includes('experiment') || t.includes('protocol') || t.includes('hypothesis') || t.includes('variables')) {
    return [
      "For planning, the **Experiments** section is best.",
      "A simple experiment template:",
      "• Title + date + status",
      "• Hypothesis",
      "• Protocol steps",
      "• Variables/conditions",
      "• Notes + Results",
      "",
      "Want a template for PCR / gel / culture / ELISA, etc.?"
    ].join('\n');
  }

  return [
    "Got it. (Frontend demo response)",
    "When we add a backend, this chat will call a real AI API.",
    "For now, tell me what you're trying to do and I’ll point you to the right tool."
  ].join('\n');
}
