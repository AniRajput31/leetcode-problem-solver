import React, { useState } from 'react';
import { Clock, HardDrive, Lightbulb, AlertTriangle, Zap, FileText, ChevronDown, ChevronRight, Copy, Check } from 'lucide-react';

const AnalysisDisplay = ({ analysis, onNewAnalysis }) => {
  const [expandedSections, setExpandedSections] = useState({});
  const [copiedItems, setCopiedItems] = useState({});

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const copyToClipboard = async (text, itemId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItems(prev => ({ ...prev, [itemId]: true }));
      setTimeout(() => {
        setCopiedItems(prev => ({ ...prev, [itemId]: false }));
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const renderCompleteAnalysis = (data) => (
    <div className="analysis-results">
      <div className="analysis-header">
        <h2>📊 Complete Problem Analysis</h2>
      </div>

      <div className="analysis-grid">
        <div className="analysis-card summary-card">
          <div className="card-header">
            <FileText className="card-icon" />
            <h3>Problem Summary</h3>
          </div>
          <div className="card-content">
            <p>{data.summary}</p>
          </div>
        </div>

        <div className="analysis-card complexity-card">
          <div className="card-header">
            <Clock className="card-icon" />
            <h3>Time Complexity</h3>
          </div>
          <div className="card-content">
            <div className="complexity-badge time">
              {data.timeComplexity}
            </div>
          </div>
        </div>

        <div className="analysis-card complexity-card">
          <div className="card-header">
            <HardDrive className="card-icon" />
            <h3>Space Complexity</h3>
          </div>
          <div className="card-content">
            <div className="complexity-badge space">
              {data.spaceComplexity}
            </div>
          </div>
        </div>

        <div className="analysis-card concepts-card">
          <div className="card-header">
            <Zap className="card-icon" />
            <h3>Key Concepts</h3>
          </div>
          <div className="card-content">
            <div className="concepts-list">
              {data.keyConcepts?.map((concept, index) => (
                <span key={index} className="concept-tag">
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="expandable-sections">
        <div className="expandable-section">
          <button
            className="section-toggle"
            onClick={() => toggleSection('approach')}
          >
            {expandedSections.approach ? <ChevronDown /> : <ChevronRight />}
            <Zap className="section-icon" />
            <span>Optimal Approach</span>
          </button>
          {expandedSections.approach && (
            <div className="section-content">
              <p>{data.optimalApproach}</p>
            </div>
          )}
        </div>

        <div className="expandable-section">
          <button
            className="section-toggle"
            onClick={() => toggleSection('steps')}
          >
            {expandedSections.steps ? <ChevronDown /> : <ChevronRight />}
            <Lightbulb className="section-icon" />
            <span>Solution Steps</span>
          </button>
          {expandedSections.steps && (
            <div className="section-content">
              <ol className="solution-steps">
                {data.solutionSteps?.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="expandable-section">
          <button
            className="section-toggle"
            onClick={() => toggleSection('edgeCases')}
          >
            {expandedSections.edgeCases ? <ChevronDown /> : <ChevronRight />}
            <AlertTriangle className="section-icon" />
            <span>Edge Cases</span>
          </button>
          {expandedSections.edgeCases && (
            <div className="section-content">
              <ul className="edge-cases-list">
                {data.edgeCases?.map((edgeCase, index) => (
                  <li key={index}>{edgeCase}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderHints = (hints) => (
    <div className="analysis-results">
      <div className="analysis-header">
        <h2>💡 Progressive Hints</h2>
        <p>Follow these hints step by step to solve the problem</p>
      </div>

      <div className="hints-container">
        {hints.map((hint, index) => (
          <div key={index} className={`hint-card level-${hint.level}`}>
            <div className="hint-header">
              <div className="hint-level">Hint {hint.level}</div>
              <h3>{hint.title}</h3>
            </div>
            <div className="hint-content">
              <p>{hint.hint}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEdgeCases = (edgeCases) => (
    <div className="analysis-results">
      <div className="analysis-header">
        <h2>⚠️ Edge Cases</h2>
        <p>Important test cases to consider for your solution</p>
      </div>

      <div className="edge-cases-grid">
        {edgeCases.map((edgeCase, index) => (
          <div key={index} className="edge-case-card">
            <div className="edge-case-header">
              <h3>{edgeCase.case}</h3>
              <button
                className="copy-btn"
                onClick={() => copyToClipboard(
                  `Input: ${edgeCase.input}\nOutput: ${edgeCase.expectedOutput}`,
                  `edge-${index}`
                )}
              >
                {copiedItems[`edge-${index}`] ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <div className="edge-case-content">
              <div className="test-case">
                <strong>Input:</strong> <code>{edgeCase.input}</code>
              </div>
              <div className="test-case">
                <strong>Expected Output:</strong> <code>{edgeCase.expectedOutput}</code>
              </div>
              <div className="reasoning">
                <strong>Why it matters:</strong> {edgeCase.reasoning}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderOptimalApproach = (approach) => (
    <div className="analysis-results">
      <div className="analysis-header">
        <h2>⚡ Optimal Approach</h2>
        <p>The most efficient solution for this problem</p>
      </div>

      <div className="optimal-approach-content">
        <div className="approach-overview">
          <div className="algorithm-badge">
            {approach.optimalAlgorithm}
          </div>
          
          <div className="complexity-info">
            <div className="complexity-item">
              <Clock className="complexity-icon" />
              <span>Time: {approach.timeComplexity}</span>
            </div>
            <div className="complexity-item">
              <HardDrive className="complexity-icon" />
              <span>Space: {approach.spaceComplexity}</span>
            </div>
          </div>
        </div>

        <div className="explanation-section">
          <h3>Why This Approach is Optimal</h3>
          <p>{approach.explanation}</p>
        </div>

        {approach.implementationTips && (
          <div className="tips-section">
            <h3>Implementation Tips</h3>
            <ul>
              {approach.implementationTips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}

        {approach.alternatives && (
          <div className="alternatives-section">
            <h3>Alternative Approaches</h3>
            <ul>
              {approach.alternatives.map((alt, index) => (
                <li key={index}>{alt}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );

  const renderSummary = (summary) => (
    <div className="analysis-results">
      <div className="analysis-header">
        <h2>📝 Problem Summary</h2>
      </div>

      <div className="summary-content">
        <div className="summary-text">
          {summary.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAnalysis = () => {
    const { type, data } = analysis;

    switch (type) {
      case 'complete':
        return renderCompleteAnalysis(data);
      case 'hints':
        return renderHints(data.hints);
      case 'edgeCases':
        return renderEdgeCases(data.edgeCases);
      case 'optimal':
        return renderOptimalApproach(data);
      case 'summary':
        return renderSummary(data.summary);
      default:
        return <div>Unknown analysis type</div>;
    }
  };

  return (
    <div className="analysis-container">
      {renderAnalysis()}
      
      <div className="analysis-actions">
        <button onClick={onNewAnalysis} className="new-analysis-btn">
          Analyze Another Problem
        </button>
      </div>
    </div>
  );
};

export default AnalysisDisplay; 