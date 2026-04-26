# Voca - AI Career Mentor & Mock Interview Specialist

<div align="center">

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?style=flat-square&logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-5.2.1-black?style=flat-square&logo=express)](https://expressjs.com/)
[![Google Gemini API](https://img.shields.io/badge/Google%20Gemini%20API-Latest-blue?style=flat-square&logo=google)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-ISC-yellow?style=flat-square)](LICENSE)

**Interactive job interview simulation with AI providing real-time constructive feedback**

[Features](#features) • [Installation](#installation) • [Usage](#usage) • [Configuration](#configuration) • [API](#api)

</div>

---

## 📋 Table of Contents

- [About Project](#about-project)
- [Key Features](#key-features)
- [Technology](#technology)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)

---

## 🎯 About Project

**Voca** is an AI-powered application designed to help young professionals prepare for entering the job market. With a supportive and professional character, Voca conducts realistic job interview simulations while providing constructive feedback based on the **STAR** method (Situation, Task, Action, Result).

Voca is not just answering questions, but also:
- Evaluating the quality of your answers
- Providing specific improvement suggestions
- Helping you build confidence in interviews
- Offering professional guidance in job searching

---

## ✨ Key Features

### 🤖 AI Career Mentor
- **Friendly & Professional Character**: Voca introduces himself with a clear name and role in the first conversation
- **Interactive Questions**: Interview is conducted one by one to ensure answer quality
- **Real-time Feedback**: In-depth evaluation after each answer

### 📊 Comprehensive Evaluation System
Each answer is evaluated with the following format:
- **Answer Score** (1-10)
- **Strengths** - Positive points from the answer
- **Weaknesses** - Areas that need improvement
- **Improvement Recommendations** - Specific suggestions to enhance answer quality

---

## 🛠️ Technology Stack

**Backend:**
- **Node.js** - JavaScript runtime
- **Express.js** v5.2.1 - Web framework
- **Google Genai SDK** v1.50.1 - AI API integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

**Frontend:**
- **HTML5** - Markup
- **CSS3** - Styling
- **Vanilla JavaScript** - Client-side logic

---

## 📦 Installation

### Prerequisites
- Node.js version 18 or higher
- npm or yarn
- Google Gemini API Key

### Steps

1. **Clone repository**
   ```bash
   git clone https://github.com/primesatya/gemini-chatbot-api.git
   cd gemini-chatbot-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** (see [Configuration](#configuration) section)

5. **Run the application**
   ```bash
   npm start
   # or
   node index.js
   ```

6. **Open browser and access**
   ```
   http://localhost:3000
   ```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory with the following configuration:

```env
# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key_here

# Server
PORT=3000
NODE_ENV=development
```

### Getting Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Login with your Google account
3. Create a new API key
4. Copy the API key and add it to the `.env` file

### Model Configuration

The `index.js` file uses several model options:
- `gemini-2.5-flash` - Latest model with best capabilities
- `gemini-2.0-flash` - Stable model with good performance
- `gemini-2.5-flash-lite` - Lightweight model for fast responses (default)

You can change the model by editing the line in `index.js`:
```javascript
const GEMINI_MODEL = 'gemini-2.5-flash-lite';
```

---

## 🚀 Usage

### Running the Server

```bash
npm start
```

The server will run at `http://localhost:3000`

### Using the Chat Interface

1. Open your browser to `http://localhost:3000`
2. You will be greeted by Voca introducing itself in the first conversation
3. Answer questions about the job position you are applying for
4. Follow the interview simulation by answering each question
5. Get feedback and improvement suggestions for each answer

### Example Interaction

**Voca:**
> Hello! My name is Voca, you can call me Senpai. I am an AI Career Mentor and Mock Interview Specialist. I'm ready to help you prepare for your job interview. What position are you applying for?

**User:**
> I'm applying for a Full Stack Developer position

**Voca:**
> Great! Let's start the interview simulation for the Full Stack Developer position. First question: Tell me about your experience in developing full-stack applications...

---

## 🔌 API Endpoints

### POST `/api/chat`

Send a chat message and receive a response from AI.

**Request Body:**
```json
{
  "conversation": [
    {
      "role": "user",
      "text": "Hello Voca, I want to do an interview simulation"
    },
    {
      "role": "model",
      "text": "Hello! I am Voca..."
    },
    {
      "role": "user",
      "text": "I'm applying for a Frontend Developer position"
    }
  ]
}
```

**Response Body (Success):**
```json
{
  "result": "Great! Let's start the interview simulation..."
}
```

**Response Body (Error):**
```json
{
  "error": "Conversation must be an array!"
}
```

**Status Code:**
- `200` - Success
- `500` - Server error

**Notes:**
- `conversation` must be an array
- Each item in the array must have `role` ("user" or "model") and `text`
- Response is limited to a maximum of 1000 tokens

---

## 📁 Project Structure

```
gemini-chatbot-api/
├── public/                    # Frontend files
│   ├── index.html            # Main HTML file
│   ├── script.js             # Client-side JavaScript
│   └── style.css             # Styling
├── index.js                  # Server entry point
├── package.json              # Dependencies & scripts
├── .env                      # Environment variables (do not commit)
├── .env.example              # Environment variables template
└── README.md                 # Project documentation
```

---

## 🔐 Security Notes

- **Do not commit `.env` file** - Always use `.env.example` as a template
- **API Key**: Keep your API key secret
- **CORS**: Already configured for development, adjust for production
- **Input Validation**: API already performs basic input validation

---

<div align="center">

© 2024 Voca - AI Career Mentor. All rights reserved.

</div>
