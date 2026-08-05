// Central API configuration for the Expense Tracker frontend.
//
// In development, requests go to '/api/v1' and are proxied to the backend
// via setupProxy.js, OR you can set REACT_APP_API_URL to the full backend URL.
//
// In production (Vercel), set REACT_APP_API_URL in the Vercel dashboard to the
// Render backend URL, e.g. https://expense-tracker-backend.onrender.com
//
// The API URL is read from the environment variable, falling back to '/api/v1'.

export const API_URL = process.env.REACT_APP_API_URL || "/api/v1";
