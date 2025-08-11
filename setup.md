# Quick Setup Guide

## 1. Install Dependencies
```bash
npm run install-all
```

## 2. Create Environment File
Create a file named `.env` in the `server` directory with the following content:

```env
# OpenAI API Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for production CORS)
FRONTEND_URL=http://localhost:3000
```

## 3. Get OpenAI API Key
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Replace `your_openai_api_key_here` in the .env file

## 4. Start the Application
```bash
npm run dev
```

This will start both the frontend (localhost:3000) and backend (localhost:5000) servers.

## Troubleshooting
- Make sure Node.js v16+ is installed
- Ensure the .env file is in the server directory (not root)
- Check that your OpenAI API key is valid and has credits 