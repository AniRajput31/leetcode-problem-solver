import React from 'react';
import { Code, Brain, Target } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <Code className="logo-icon" />
          <h1>LeetCode Helper</h1>
        </div>
        <div className="header-subtitle">
          <div className="feature-highlights">
            <span className="feature">
              <Brain size={16} />
              AI-Powered Analysis
            </span>
            <span className="feature">
              <Target size={16} />
              Smart Hints & Solutions
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 