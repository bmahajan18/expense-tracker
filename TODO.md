# Render Backend Deployment TODO

## Status: In Progress

### Backend changes (for Render)
- [x] 1. Update `Backend/app.js` — uncomment `app.listen`, make CORS configurable via `CORS_ORIGIN` env var
- [x] 2. Fix `Backend/api/auth/register.js` — remove broken `import cors` line
- [x] 3. Create `Backend/.env.example` — document MONGO_URL, JWT_SECRET, PORT, CORS_ORIGIN
- [x] 4. Create `render.yaml` — Render Blueprint for one-click Web Service deployment

### Frontend changes (point to Render backend)
- [x] 5. Create `Frontend/src/Config/api.js` — central API_URL config
- [x] 6. Update `Frontend/src/index.js` — remove hardcoded localhost baseURL
- [x] 7. Update `Frontend/src/Context/globalContext.js` — use config API_URL
- [x] 8. Update `Frontend/src/Components/Login/login.js` & `Register/register.js` — use config API_URL

### Git
- [ ] 9. Create branch `blackboxai/render-deploy`, commit, and push to GitHub

### Deploy (user action via dashboards)
- [ ] 10. Create Render Web Service (root `Backend`, start `npm start`), set MONGO_URL + JWT_SECRET + CORS_ORIGIN
- [ ] 11. Set REACT_APP_API_URL to Render URL in Vercel and redeploy frontend
- [ ] 12. Test full flow: register/login/add expense
