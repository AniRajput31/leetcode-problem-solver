# 🚀 LeetCode Helper - AI-Powered Problem Analysis

An intelligent web application that helps students solve LeetCode problems by providing AI-powered hints, comprehensive analysis, edge cases, complexity analysis, and optimal approach suggestions.

![LeetCode Helper](https://img.shields.io/badge/LeetCode-Helper-blue?style=for-the-badge&logo=leetcode)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-412991?style=for-the-badge&logo=openai)

## ✨ Features

### 🧠 Complete Problem Analysis
- **Problem Summary**: Concise overview of what the problem is asking
- **Time & Space Complexity**: Big O analysis with detailed explanations
- **Key Concepts**: Algorithms and data structures involved
- **Solution Strategy**: Step-by-step approach to solve the problem

### 💡 Progressive Hints System
- **Difficulty-Aware**: Adjusts hint complexity based on problem difficulty
- **Step-by-Step**: Gradual guidance without spoiling the solution
- **Conceptual to Implementation**: From understanding to coding details

### ⚠️ Edge Cases Identification
- **Boundary Conditions**: Empty arrays, single elements, maximum constraints
- **Special Cases**: Corner cases that might break your solution
- **Test Examples**: Input/output pairs with explanations

### ⚡ Optimal Approach Analysis
- **Algorithm Recommendations**: Best approach for the specific problem
- **Complexity Comparison**: Why this approach is optimal
- **Implementation Tips**: Practical coding guidance
- **Alternative Solutions**: Trade-offs and other viable approaches

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on all devices
- **Beautiful Animations**: Smooth loading states and transitions
- **Intuitive Interface**: Clean, professional design
- **Dark/Light Theme Support**: (Coming soon)

## 🛠️ Technology Stack

### Frontend
- **React 18.2**: Modern React with hooks and functional components
- **Lucide React**: Beautiful, customizable icons
- **Axios**: HTTP client for API communication
- **CSS3**: Custom styling with modern features
- **Responsive Design**: Mobile-first approach

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **OpenAI API**: GPT-3.5-turbo for intelligent analysis
- **CORS**: Cross-origin resource sharing
- **Helmet**: Security middleware
- **Rate Limiting**: API protection

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/leetcode-helper.git
cd leetcode-helper
```

2. **Install all dependencies**
```bash
npm run install-all
```

3. **Set up environment variables**
```bash
cd server
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API key:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

4. **Start the development servers**
```bash
# From the root directory
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

### 🔑 Getting an OpenAI API Key

1. Go to [OpenAI's website](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to the API section
4. Generate a new API key
5. Add it to your `.env` file

**Note**: OpenAI API usage is pay-per-use. Monitor your usage in the OpenAI dashboard.

## 📖 Usage Guide

### Basic Usage

1. **Enter Problem Statement**
   - Paste your LeetCode problem description
   - Include examples and constraints
   - Use the "Load Example" button to see a sample

2. **Add Your Code (Optional)**
   - Paste your current solution attempt
   - Get personalized feedback and improvements
   - Compare with optimal solutions

3. **Choose Analysis Type**
   - **Complete Analysis**: Full breakdown with all features
   - **Summarize**: Quick problem overview
   - **Get Hints**: Progressive guidance
   - **Edge Cases**: Important test cases
   - **Optimal Approach**: Best solution strategy

4. **Review Results**
   - Interactive expandable sections
   - Copy-to-clipboard functionality
   - Detailed explanations and examples

### Advanced Features

- **Difficulty Levels**: Adjust hint complexity (Easy/Medium/Hard)
- **Copy Functionality**: Copy edge cases and code snippets
- **Progressive Disclosure**: Expandable sections for detailed information
- **Responsive Design**: Use on any device

## 🏗️ Project Structure

```
leetcode-helper/
├── 📁 client/                 # React frontend
│   ├── 📁 public/            # Public assets
│   ├── 📁 src/
│   │   ├── 📁 components/    # React components
│   │   │   ├── Header.js     # App header
│   │   │   ├── ProblemInput.js
│   │   │   ├── AnalysisDisplay.js
│   │   │   └── LoadingSpinner.js
│   │   ├── 📁 services/      # API services
│   │   │   └── apiService.js
│   │   ├── App.js           # Main App component
│   │   ├── App.css          # Styles
│   │   └── index.js         # React entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── 📁 server/                # Express backend
│   ├── 📁 routes/           # API routes
│   │   └── problemAnalysis.js
│   ├── 📁 services/         # Business logic
│   │   └── aiService.js     # OpenAI integration
│   ├── index.js             # Server entry point
│   ├── package.json
│   └── .env.example         # Environment template
├── package.json             # Root package.json
└── README.md               # This file
```

## 🔌 API Endpoints

### Problem Analysis
- `POST /api/problem/analyze` - Complete problem analysis
- `POST /api/problem/hints` - Get progressive hints
- `POST /api/problem/edge-cases` - Identify edge cases
- `POST /api/problem/optimal-approach` - Get optimal solution
- `POST /api/problem/summarize` - Summarize problem

### System
- `GET /api/health` - Health check endpoint

## 🔧 Configuration

### Environment Variables

**Server (.env)**
```env
OPENAI_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Client (.env.local)** *(optional)*
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Rate Limiting
- 100 requests per 15 minutes per IP
- Configurable in `server/index.js`

### Security Features
- Helmet.js for security headers
- CORS configuration
- Request/response validation
- Error handling middleware

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the client: `cd client && npm run build`
2. Deploy the `build` folder
3. Set environment variables in your hosting platform

### Backend (Heroku/Railway/Render)
1. Push the `server` folder to your hosting platform
2. Set environment variables
3. Update CORS settings for production

### Environment Variables for Production
```env
NODE_ENV=production
OPENAI_API_KEY=your_production_api_key
PORT=5000
FRONTEND_URL=https://your-frontend-domain.com
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

### Code Style
- Use ES6+ features
- Follow React best practices
- Comment complex logic
- Use meaningful variable names

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT-3.5 API
- **React** and **Express** communities
- **Lucide React** for beautiful icons
- All contributors and users

## 📞 Support

If you have any questions or need help:

1. Check the [Issues](https://github.com/yourusername/leetcode-helper/issues) section
2. Create a new issue if your problem isn't covered
3. For urgent matters, contact [your-email@example.com]

## 🔮 Roadmap

### Version 2.0 (Coming Soon)
- [ ] User authentication and saved problems
- [ ] Dark mode support
- [ ] Multiple programming languages support
- [ ] Problem difficulty detection
- [ ] Solution code generation
- [ ] Collaborative features
- [ ] Mobile app (React Native)
- [ ] Chrome extension

### Version 1.1 (Next Release)
- [ ] Better error handling
- [ ] Offline mode
- [ ] Problem categories/tags
- [ ] Search functionality
- [ ] Performance optimizations

---

**Happy Coding! 🎉**

Made with ❤️ for the coding community 