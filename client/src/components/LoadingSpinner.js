import React from 'react';
import { Brain, Code, Zap } from 'lucide-react';

const LoadingSpinner = () => {
  const loadingMessages = [
    "🧠 Analyzing problem complexity...",
    "⚡ Generating optimal solutions...",
    "🔍 Identifying edge cases...",
    "💡 Crafting intelligent hints...",
    "📊 Computing time & space complexity..."
  ];

  const [currentMessage, setCurrentMessage] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [loadingMessages.length]);

  return (
    <div className="loading-container">
      <div className="loading-content">
        <div className="loading-animation">
          <div className="pulse-ring">
            <div className="pulse-ring-inner">
              <Brain className="loading-icon" />
            </div>
          </div>
          
          <div className="floating-icons">
            <Code className="floating-icon icon-1" />
            <Zap className="floating-icon icon-2" />
          </div>
        </div>
        
        <div className="loading-text">
          <h3>AI is thinking...</h3>
          <p className="loading-message">
            {loadingMessages[currentMessage]}
          </p>
          
          <div className="progress-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner; 