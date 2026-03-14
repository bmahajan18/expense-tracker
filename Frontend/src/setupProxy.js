const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // Proxy /api/v1 requests to backend - forward as-is without rewriting
  app.use(
    '/api/v1',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'  // Enable debug logging to see proxy activity
    })
  );
  
  // Also proxy /api requests for backward compatibility
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true
    })
  );
};

