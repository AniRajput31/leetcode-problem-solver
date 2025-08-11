const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
      logLevel: 'warn',
      onError: (err, req, res) => {
        console.log('Proxy Error:', err.message);
        res.status(500).json({
          error: 'Backend server is not running. Please start the server first.',
          message: 'Run "npm run dev" from the root directory or start the backend separately.'
        });
      }
    })
  );
}; 