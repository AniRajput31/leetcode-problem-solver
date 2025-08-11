import React, { useState } from 'react';
import { Send, FileText, Lightbulb, AlertTriangle, Zap, BarChart3, Trash2 } from 'lucide-react';
import apiService from '../services/apiService';

const ProblemInput = ({ 
  onAnalysisStart, 
  onAnalysisComplete, 
  onAnalysisEnd, 
  onError, 
  onClear,
  loading 
}) => {
  const [problemStatement, setProblemStatement] = useState('');
  const [currentCode, setCurrentCode] = useState('');
  const [activeTab, setActiveTab] = useState('complete');
  const [difficultyLevel, setDifficultyLevel] = useState('medium');

  const analysisTypes = [
    { id: 'complete', label: 'Complete Analysis', icon: BarChart3, color: 'blue' },
    { id: 'summary', label: 'Summarize', icon: FileText, color: 'green' },
    { id: 'hints', label: 'Get Hints', icon: Lightbulb, color: 'yellow' },
    { id: 'edgeCases', label: 'Edge Cases', icon: AlertTriangle, color: 'orange' },
    { id: 'optimal', label: 'Optimal Approach', icon: Zap, color: 'purple' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!problemStatement.trim()) {
      onError('Please enter a problem statement');
      return;
    }

    onAnalysisStart();

    try {
      let result;
      
      switch (activeTab) {
        case 'complete':
          result = await apiService.analyzeProblem(problemStatement, currentCode);
          break;
        case 'summary':
          result = await apiService.summarizeProblem(problemStatement);
          break;
        case 'hints':
          result = await apiService.getHints(problemStatement, currentCode, difficultyLevel);
          break;
        case 'edgeCases':
          result = await apiService.getEdgeCases(problemStatement);
          break;
        case 'optimal':
          result = await apiService.getOptimalApproach(problemStatement, currentCode);
          break;
        default:
          throw new Error('Invalid analysis type');
      }

      onAnalysisComplete({ type: activeTab, data: result });
    } catch (error) {
      onError(error.message || 'An error occurred during analysis');
    } finally {
      onAnalysisEnd();
    }
  };

  const handleClear = () => {
    setProblemStatement('');
    setCurrentCode('');
    onClear();
  };

  const exampleProblem = `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

Example 2:
Input: nums = [3,2,4], target = 6
Output: [1,2]

Example 3:
Input: nums = [3,3], target = 6
Output: [0,1]

Constraints:
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9
- Only one valid answer exists.`;

  const loadExample = () => {
    setProblemStatement(exampleProblem);
  };

  return (
    <div className="problem-input-container">
      <div className="input-header">
        <h2>Enter LeetCode Problem</h2>
        <div className="header-actions">
          <button 
            type="button" 
            onClick={loadExample}
            className="example-btn"
            disabled={loading}
          >
            Load Example
          </button>
          <button 
            type="button" 
            onClick={handleClear}
            className="clear-btn"
            disabled={loading}
          >
            <Trash2 size={16} />
            Clear
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="problem-form">
        <div className="form-group">
          <label htmlFor="problemStatement">Problem Statement *</label>
          <textarea
            id="problemStatement"
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            placeholder="Paste your LeetCode problem statement here..."
            rows="8"
            required
            disabled={loading}
            className="problem-textarea"
          />
        </div>

        <div className="form-group">
          <label htmlFor="currentCode">Your Current Code (Optional)</label>
          <textarea
            id="currentCode"
            value={currentCode}
            onChange={(e) => setCurrentCode(e.target.value)}
            placeholder="Paste your current solution attempt here..."
            rows="6"
            disabled={loading}
            className="code-textarea"
          />
        </div>

        {activeTab === 'hints' && (
          <div className="form-group">
            <label htmlFor="difficulty">Difficulty Level</label>
            <select
              id="difficulty"
              value={difficultyLevel}
              onChange={(e) => setDifficultyLevel(e.target.value)}
              disabled={loading}
              className="difficulty-select"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        )}

        <div className="analysis-tabs">
          <div className="tabs-header">
            <h3>Choose Analysis Type</h3>
          </div>
          <div className="tabs-container">
            {analysisTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setActiveTab(type.id)}
                  className={`tab-button ${activeTab === type.id ? 'active' : ''} ${type.color}`}
                  disabled={loading}
                >
                  <Icon size={20} />
                  <span>{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button 
          type="submit" 
          className={`submit-btn ${activeTab}`}
          disabled={loading || !problemStatement.trim()}
        >
          <Send size={20} />
          <span>
            {loading ? 'Analyzing...' : `Get ${analysisTypes.find(t => t.id === activeTab)?.label}`}
          </span>
        </button>
      </form>
    </div>
  );
};

export default ProblemInput; 