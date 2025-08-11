const express = require('express');
const router = express.Router();
const { analyzeProblem, getHints, getEdgeCases, getOptimalApproach, summarizeProblem } = require('../services/aiService');

// Analyze complete problem
router.post('/analyze', async (req, res) => {
  try {
    const { problemStatement, code } = req.body;
    
    if (!problemStatement) {
      return res.status(400).json({ error: 'Problem statement is required' });
    }

    const analysis = await analyzeProblem(problemStatement, code);
    res.json(analysis);
  } catch (error) {
    console.error('Error analyzing problem:', error);
    res.status(500).json({ error: 'Failed to analyze problem' });
  }
});

// Get hints for a problem
router.post('/hints', async (req, res) => {
  try {
    const { problemStatement, currentCode, difficultyLevel } = req.body;
    
    if (!problemStatement) {
      return res.status(400).json({ error: 'Problem statement is required' });
    }

    const hints = await getHints(problemStatement, currentCode, difficultyLevel);
    res.json({ hints });
  } catch (error) {
    console.error('Error getting hints:', error);
    res.status(500).json({ error: 'Failed to get hints' });
  }
});

// Get edge cases
router.post('/edge-cases', async (req, res) => {
  try {
    const { problemStatement } = req.body;
    
    if (!problemStatement) {
      return res.status(400).json({ error: 'Problem statement is required' });
    }

    const edgeCases = await getEdgeCases(problemStatement);
    res.json({ edgeCases });
  } catch (error) {
    console.error('Error getting edge cases:', error);
    res.status(500).json({ error: 'Failed to get edge cases' });
  }
});

// Get optimal approach
router.post('/optimal-approach', async (req, res) => {
  try {
    const { problemStatement, currentApproach } = req.body;
    
    if (!problemStatement) {
      return res.status(400).json({ error: 'Problem statement is required' });
    }

    const optimalApproach = await getOptimalApproach(problemStatement, currentApproach);
    res.json(optimalApproach);
  } catch (error) {
    console.error('Error getting optimal approach:', error);
    res.status(500).json({ error: 'Failed to get optimal approach' });
  }
});

// Summarize problem
router.post('/summarize', async (req, res) => {
  try {
    const { problemStatement } = req.body;
    
    if (!problemStatement) {
      return res.status(400).json({ error: 'Problem statement is required' });
    }

    const summary = await summarizeProblem(problemStatement);
    res.json({ summary });
  } catch (error) {
    console.error('Error summarizing problem:', error);
    res.status(500).json({ error: 'Failed to summarize problem' });
  }
});

module.exports = router; 