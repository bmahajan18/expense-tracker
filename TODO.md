# Render Backend Deployment TODO

## Status: In Progress

### Backend changes (for Render) — DONE
- [x] 1. Update `Backend/app.js` — uncomment `app.listen`, make CORS configurable via `CORS_ORIGIN` env var
- [x] 2. Fix `Backend/api/auth/register.js` — remove broken `import cors` line
- [x] 3. Create `Backend/.env.example` — document MONGO_URL, JWT_SECRET, PORT, CORS_ORIGIN
- [x] 4. Create `render.yaml` — Render Blueprint for one-click Web Service deployment

### Frontend changes (point to Render backend) — DONE
- [x] 5. Create `Frontend/src/Config/api.js` — central API_URL config
- [x] 6. Update `Frontend/src/index.js` — remove hardcoded localhost baseURL
- [x] 7. Update `Frontend/src/Context/globalContext.js` — use config API_URL
- [x] 8. Update `Frontend/src/Components/Login/login.js` & `Register/register.js` — use config API_URL

### Git — DONE
- [x] 9. Commit and push to GitHub (main)

### Deploy — IN PROGRESS
- [x] 10. Create Render Web Service (root `Backend`, start `npm start`) — service `expense-tracker-backend-8akn.onrender.com`
- [x] 11. Set env vars on Render: NODE_ENV=production, JWT_SECRET, CORS_ORIGIN
- [ ] 12. Set MONGO_URL on Render (MongoDB Atlas connection string) — REQUIRED, not yet provided
- [ ] 13. Redeploy + verify backend health endpoint
- [ ] 14. Set REACT_APP_API_URL to Render URL in Vercel and redeploy frontend
- [ ] 15. Test full flow: register/login/add expense
