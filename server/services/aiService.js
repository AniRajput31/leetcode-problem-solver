const OpenAI = require('openai');

// Check if API key is provided
const apiKey = process.env.OPENAI_API_KEY;
const hasValidApiKey = apiKey && apiKey !== 'your_openai_api_key_here';

let openai = null;
if (hasValidApiKey) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Analyze complete problem with all aspects
async function analyzeProblem(problemStatement, code = '') {
  // Return demo data if no valid API key
  if (!hasValidApiKey) {
    return getDemoAnalysis();
  }
  
  try {
    const prompt = `
Analyze this LeetCode problem comprehensively. Provide a detailed analysis including:

Problem Statement: ${problemStatement}
${code ? `Current Code: ${code}` : ''}

Please provide:
1. Problem Summary (brief overview)
2. Time Complexity analysis
3. Space Complexity analysis
4. Key Concepts/Algorithms involved
5. Edge Cases to consider
6. Optimal Approach explanation
7. Step-by-step solution strategy

Format the response as a JSON object with these fields:
{
  "summary": "Brief problem overview",
  "timeComplexity": "Big O notation with explanation",
  "spaceComplexity": "Big O notation with explanation",
  "keyConcepts": ["array of key concepts"],
  "edgeCases": ["array of edge cases"],
  "optimalApproach": "Detailed explanation of optimal approach",
  "solutionSteps": ["array of step-by-step solution strategy"]
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1500,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in analyzeProblem:', error);
    throw new Error('Failed to analyze problem');
  }
}

// Get progressive hints
async function getHints(problemStatement, currentCode = '', difficultyLevel = 'medium') {
  try {
    const prompt = `
Provide progressive hints for this LeetCode problem. Give hints that gradually guide the student without giving away the complete solution.

Problem: ${problemStatement}
${currentCode ? `Student's current code: ${currentCode}` : ''}
Difficulty Level: ${difficultyLevel}

Provide 3-5 progressive hints starting from conceptual understanding to implementation details:
1. First hint should be about understanding the problem
2. Second hint about the general approach/algorithm
3. Third hint about implementation details
4. Additional hints if needed for optimization

Return as JSON array of hint objects:
[
  {
    "level": 1,
    "title": "Understanding the Problem",
    "hint": "hint text"
  },
  ...
]
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 800,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in getHints:', error);
    throw new Error('Failed to get hints');
  }
}

// Get edge cases
async function getEdgeCases(problemStatement) {
  try {
    const prompt = `
Identify important edge cases for this LeetCode problem:

Problem: ${problemStatement}

Provide a comprehensive list of edge cases that students should test their solution against.
Include:
- Boundary conditions
- Empty/null inputs
- Single element cases
- Maximum/minimum constraints
- Special patterns or arrangements

Return as JSON array of edge case objects:
[
  {
    "case": "description of edge case",
    "input": "example input",
    "expectedOutput": "expected output",
    "reasoning": "why this is an important edge case"
  },
  ...
]
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1000,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in getEdgeCases:', error);
    throw new Error('Failed to get edge cases');
  }
}

// Get optimal approach
async function getOptimalApproach(problemStatement, currentApproach = '') {
  try {
    const prompt = `
Analyze and suggest the optimal approach for this LeetCode problem:

Problem: ${problemStatement}
${currentApproach ? `Current approach: ${currentApproach}` : ''}

Provide:
1. The most optimal algorithm/approach
2. Time and space complexity comparison
3. Why this approach is optimal
4. Trade-offs and alternatives
5. Implementation guidance

Return as JSON object:
{
  "optimalAlgorithm": "name of optimal algorithm/approach",
  "timeComplexity": "Big O with explanation",
  "spaceComplexity": "Big O with explanation",
  "explanation": "detailed explanation of why this is optimal",
  "alternatives": ["array of alternative approaches with their trade-offs"],
  "implementationTips": ["array of implementation guidance"]
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1200,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in getOptimalApproach:', error);
    throw new Error('Failed to get optimal approach');
  }
}

// Summarize problem
async function summarizeProblem(problemStatement) {
  try {
    const prompt = `
Provide a clear, concise summary of this LeetCode problem:

Problem: ${problemStatement}

Create a summary that includes:
1. What the problem is asking
2. Key constraints
3. Expected input/output format
4. Main challenge or difficulty

Keep it concise but comprehensive. Return as a plain text summary.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 400,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error in summarizeProblem:', error);
    throw new Error('Failed to summarize problem');
  }
}

// Demo functions for testing without API key
function getDemoAnalysis() {
  return {
    summary: "This is a classic Two Sum problem where you need to find two numbers in an array that add up to a target value.",
    timeComplexity: "O(n) - Single pass through the array using hash map",
    spaceComplexity: "O(n) - Hash map to store previously seen numbers",
    keyConcepts: ["Hash Map", "Array Traversal", "Two Pointers Alternative"],
    edgeCases: ["Empty array", "No solution exists", "Duplicate numbers", "Negative numbers"],
    optimalApproach: "Use a hash map to store numbers and their indices as you iterate through the array. For each number, check if its complement (target - current number) exists in the hash map.",
    solutionSteps: [
      "Create an empty hash map to store number-index pairs",
      "Iterate through the array with index and value",
      "Calculate complement = target - current number",
      "Check if complement exists in hash map",
      "If found, return [complement_index, current_index]",
      "If not found, store current number and index in hash map",
      "Continue until solution is found"
    ]
  };
}

function getDemoHints() {
  return [
    {
      level: 1,
      title: "Understanding the Problem",
      hint: "You need to find exactly two numbers that add up to the target. Think about what data structure can help you quickly check if a number exists."
    },
    {
      level: 2,
      title: "Approach Strategy",
      hint: "Instead of checking every pair (O(n²)), consider storing numbers you've seen before. What if you could check if the 'missing piece' already exists?"
    },
    {
      level: 3,
      title: "Implementation Details",
      hint: "Use a hash map! For each number, calculate what you need (target - current), then check if you've seen it before."
    }
  ];
}

function getDemoEdgeCases() {
  return [
    {
      case: "Empty or single element array",
      input: "nums = [], target = 5",
      expectedOutput: "No solution",
      reasoning: "Need at least two numbers to form a pair"
    },
    {
      case: "Same number used twice",
      input: "nums = [3,3], target = 6",
      expectedOutput: "[0,1]",
      reasoning: "The same value can be used if it appears multiple times"
    },
    {
      case: "Negative numbers",
      input: "nums = [-1,-2,-3,4], target = 1",
      expectedOutput: "[2,3]",
      reasoning: "Algorithm should work with negative numbers"
    }
  ];
}

function getDemoOptimalApproach() {
  return {
    optimalAlgorithm: "Hash Map Single Pass",
    timeComplexity: "O(n) - Visit each element once",
    spaceComplexity: "O(n) - Hash map storage",
    explanation: "The hash map approach is optimal because it reduces the time complexity from O(n²) to O(n) by trading space for time. Instead of checking every possible pair, we store previously seen numbers and check for complements.",
    alternatives: [
      "Brute Force O(n²): Check every pair - simple but inefficient",
      "Sort + Two Pointers O(n log n): Sort first, then use two pointers - doesn't preserve original indices"
    ],
    implementationTips: [
      "Use a Map or object to store number -> index mappings",
      "Check for complement before adding current number to avoid using same element twice",
      "Remember to return indices, not the values themselves"
    ]
  };
}

function getDemoSummary() {
  return "Two Sum Problem: Given an array of integers and a target sum, find the indices of two numbers that add up to the target. The solution uses a hash map to achieve O(n) time complexity by storing previously seen numbers and checking for complements.";
}

// Update other functions to handle missing API key
async function getHints(problemStatement, currentCode = '', difficultyLevel = 'medium') {
  if (!hasValidApiKey) {
    return getDemoHints();
  }
  // ... rest of the original function
  try {
    const prompt = `
Provide progressive hints for this LeetCode problem. Give hints that gradually guide the student without giving away the complete solution.

Problem: ${problemStatement}
${currentCode ? `Student's current code: ${currentCode}` : ''}
Difficulty Level: ${difficultyLevel}

Provide 3-5 progressive hints starting from conceptual understanding to implementation details:
1. First hint should be about understanding the problem
2. Second hint about the general approach/algorithm
3. Third hint about implementation details
4. Additional hints if needed for optimization

Return as JSON array of hint objects:
[
  {
    "level": 1,
    "title": "Understanding the Problem",
    "hint": "hint text"
  },
  ...
]
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 800,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in getHints:', error);
    throw new Error('Failed to get hints');
  }
}

async function getEdgeCases(problemStatement) {
  if (!hasValidApiKey) {
    return getDemoEdgeCases();
  }
  // ... rest of the original function
  try {
    const prompt = `
Identify important edge cases for this LeetCode problem:

Problem: ${problemStatement}

Provide a comprehensive list of edge cases that students should test their solution against.
Include:
- Boundary conditions
- Empty/null inputs
- Single element cases
- Maximum/minimum constraints
- Special patterns or arrangements

Return as JSON array of edge case objects:
[
  {
    "case": "description of edge case",
    "input": "example input",
    "expectedOutput": "expected output",
    "reasoning": "why this is an important edge case"
  },
  ...
]
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1000,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in getEdgeCases:', error);
    throw new Error('Failed to get edge cases');
  }
}

async function getOptimalApproach(problemStatement, currentApproach = '') {
  if (!hasValidApiKey) {
    return getDemoOptimalApproach();
  }
  // ... rest of the original function
  try {
    const prompt = `
Analyze and suggest the optimal approach for this LeetCode problem:

Problem: ${problemStatement}
${currentApproach ? `Current approach: ${currentApproach}` : ''}

Provide:
1. The most optimal algorithm/approach
2. Time and space complexity comparison
3. Why this approach is optimal
4. Trade-offs and alternatives
5. Implementation guidance

Return as JSON object:
{
  "optimalAlgorithm": "name of optimal algorithm/approach",
  "timeComplexity": "Big O with explanation",
  "spaceComplexity": "Big O with explanation",
  "explanation": "detailed explanation of why this is optimal",
  "alternatives": ["array of alternative approaches with their trade-offs"],
  "implementationTips": ["array of implementation guidance"]
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1200,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error in getOptimalApproach:', error);
    throw new Error('Failed to get optimal approach');
  }
}

async function summarizeProblem(problemStatement) {
  if (!hasValidApiKey) {
    return getDemoSummary();
  }
  // ... rest of the original function
  try {
    const prompt = `
Provide a clear, concise summary of this LeetCode problem:

Problem: ${problemStatement}

Create a summary that includes:
1. What the problem is asking
2. Key constraints
3. Expected input/output format
4. Main challenge or difficulty

Keep it concise but comprehensive. Return as a plain text summary.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 400,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error in summarizeProblem:', error);
    throw new Error('Failed to summarize problem');
  }
}

module.exports = {
  analyzeProblem,
  getHints,
  getEdgeCases,
  getOptimalApproach,
  summarizeProblem
}; 