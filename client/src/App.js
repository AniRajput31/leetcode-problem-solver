import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProblemInput from './components/ProblemInput';
import AnalysisDisplay from './components/AnalysisDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import TestComponent from './components/TestComponent';

function App() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalysisComplete = (analysisData) => {
    setAnalysis(analysisData);
    setError(null);
  };

  const handleAnalysisStart = () => {
    setLoading(true);
    setError(null);
    setAnalysis(null);
  };

  const handleAnalysisEnd = () => {
    setLoading(false);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
  };

  const clearResults = () => {
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="App">
      <TestComponent />
      <Header />
      <main className="main-content">
        <div className="container">
          <ProblemInput
            onAnalysisStart={handleAnalysisStart}
            onAnalysisComplete={handleAnalysisComplete}
            onAnalysisEnd={handleAnalysisEnd}
            onError={handleError}
            onClear={clearResults}
            loading={loading}
          />
          
          {loading && <LoadingSpinner />}
          
          {error && (
            <div className="error-container">
              <div className="error-message">
                <h3>❌ Error</h3>
                <p>{error}</p>
              </div>
            </div>
          )}
          
          {analysis && !loading && (
            <AnalysisDisplay 
              analysis={analysis}
              onNewAnalysis={clearResults}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App; 