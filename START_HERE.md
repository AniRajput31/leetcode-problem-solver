# 🚀 LeetCode Helper - Start Guide

## ⚠️ Important: Run Servers in Correct Order

### Step 1: Install Dependencies
```bash
npm run install-all
```

### Step 2: Create Environment File
Create a file named `.env` in the `server` directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Step 3: Start Servers (Two Options)

#### Option A: Start Both Together (Recommended)
```bash
npm run dev
```

#### Option B: Start Separately (For Debugging)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### Step 4: Access the Application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🔧 Troubleshooting

### Proxy Errors (ECONNREFUSED)
- **Cause**: Backend server not running
- **Solution**: Make sure backend starts before frontend
- **Check**: Backend should show "Server running on port 5000"

### Tailwind Warning
- **Cause**: No utility classes detected
- **Status**: Fixed with TestComponent
- **Safe to ignore**: Warning will disappear after first build

### ESLint Warning
- **Status**: Fixed in LoadingSpinner.js
- **Added**: Missing dependency in useEffect

## 🎯 Quick Test

1. Load the example problem (click "Load Example")
2. Select "Complete Analysis"
3. Click "Get Complete Analysis"
4. Should see AI analysis results

## 📞 Need Help?

If you're still seeing errors:
1. Check that Node.js v16+ is installed
2. Verify OpenAI API key is valid
3. Ensure no other apps are using ports 3000 or 5000
4. Try restarting both servers 