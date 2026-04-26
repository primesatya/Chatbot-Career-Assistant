// DOM Elements
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const submitButton = chatForm.querySelector('button[type="submit"]');
const chatBox = document.getElementById('chat-box');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const statusDot = document.querySelector('.status-dot');

// Maintain conversation history for API
let conversation = [];

// Initialize dark mode from localStorage
function initializeDarkMode() {
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
  }
}

/**
 * Toggle dark mode on/off
 */
function toggleDarkMode() {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', isDarkMode);
  darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
}

/**
 * Create loading animation (bouncing dots)
 * @returns {HTMLElement} The loading animation div
 */
function createLoadingAnimation() {
  const loadingDiv = document.createElement('div');
  loadingDiv.className = 'message message-model';
  loadingDiv.innerHTML = `
    <div class="loading-dots">
      <span class="loading-dot"></span>
      <span class="loading-dot"></span>
      <span class="loading-dot"></span>
    </div>
  `;
  return loadingDiv;
}

/**
 * Remove Markdown formatting characters (*, #, etc.)
 * @param {string} text - Text with Markdown characters
 * @returns {string} Cleaned text
 */
function cleanMarkdown(text) {
  return text
    .replace(/\*\*/g, '')  // Remove ** (bold)
    .replace(/\*/g, '')     // Remove * (italic)
    .replace(/##/g, '')     // Remove ## (headers)
    .replace(/__/g, '')     // Remove __ (underline)
    .replace(/`/g, '')      // Remove backticks
    .replace(/~/g, '');     // Remove ~ (strikethrough)
}

/**
 * Add a message to the chat display
 * @param {string} role - 'user' or 'model'
 * @param {string} text - Message text
 * @returns {HTMLElement} The created message element
 */
function addMessageToChatBox(role, text) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message message-${role}`;
  const cleanedText = role === 'model' ? cleanMarkdown(text) : text;
  messageDiv.textContent = cleanedText;
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to latest message
  return messageDiv;
}

/**
 * Send user message to backend and handle response
 * @param {string} userMessage - User's input text
 */
async function sendMessage(userMessage) {
  try {
    // Add user message to conversation history and display
    conversation.push({ role: 'user', text: userMessage });
    addMessageToChatBox('user', userMessage);

    // Disable button to prevent duplicate submissions
    submitButton.disabled = true;

    // Set status to "Thinking..."
    statusDot.classList.remove('online');
    statusDot.classList.add('offline');
    document.querySelector('.status-text').textContent = 'Thinking...';

    // Show loading animation
    const loadingDiv = createLoadingAnimation();
    chatBox.appendChild(loadingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Send request to backend API
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation })
    });

    // Handle HTTP errors
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    // Parse and validate response
    const data = await response.json();
    if (!data.result) {
      throw new Error('No result in response');
    }

    // Remove loading animation and add AI response
    loadingDiv.remove();
    addMessageToChatBox('model', data.result);

    // Add AI response to conversation history
    conversation.push({ role: 'model', text: data.result });

    // Set status back to "Online"
    statusDot.classList.add('online');
    statusDot.classList.remove('offline');
    document.querySelector('.status-text').textContent = 'Online';

  } catch (error) {
    console.error('Error sending message:', error);

    // Remove loading animation if still present
    const loadingDiv = chatBox.querySelector('.loading-dots');
    if (loadingDiv) {
      loadingDiv.closest('.message').remove();
    }

    // Show error message
    addMessageToChatBox('error', 'Sorry, failed to get response from server.');

    // Set status to Offline
    statusDot.classList.remove('online');
    statusDot.classList.add('offline');
    document.querySelector('.status-text').textContent = 'Offline';

  } finally {
    // Re-enable submit button
    submitButton.disabled = false;
  }
}

// Handle form submission
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const userMessage = userInput.value.trim();
  if (!userMessage) return;

  userInput.value = '';
  sendMessage(userMessage);
});

// Handle dark mode toggle
darkModeToggle.addEventListener('click', toggleDarkMode);

// Initialize dark mode on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeDarkMode();
  userInput.focus();
});
