import React from 'react';

// This component uses Tailwind classes to ensure they are detected
// You can delete this file once Tailwind is properly configured
const TestComponent = () => {
  return (
    <div className="hidden">
      {/* Tailwind utility classes to ensure detection */}
      <div className="flex items-center justify-center p-4 bg-blue-500 text-white rounded-lg shadow-lg">
        <span className="text-sm font-medium">Test Component</span>
      </div>
    </div>
  );
};

export default TestComponent; 