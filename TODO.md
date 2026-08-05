# Render Backend Deployment TODO

## Status: Code ready, pushed to GitHub. Deploy in progress.

### Backend changes (for Render) — DONE
- [x] 1. Update `Backend/app.js` — uncomment `app.listen`, make CORS configurable via `CORS_ORIGIN` env var
- [x] 2. Fix `Backend/db` import bug (`connectDB`) that broke server startup
- [x] 3. Fix `Backend/api/auth/register.js` — remove broken `import cors` line
- [x] 4. Create `Backend/.env.example` — document MONGO_URL, JWT_SECRET, PORT, CORS_ORIGIN
- [x] 5. Create `render.yaml` — Render Blueprint for one-click Web Service deployment

### Frontend changes (point to Render backend) — DONE
- [x] 6. Create `Frontend/src/Config/api.js` — central API_URL config via REACT_APP_API_URL
- [x] 7. Update `Frontend/src/index.js` — remove hardcoded localhost baseURL
- [x] 8. Update `Frontend/src/Context/globalContext.js` — use config API_URL
- [x] 9. Update `Frontend/src/Components/Login/login.js` & `Register/register.js` — use config API_URL

### Git — DONE
- [x] 10. Create branch `blackboxai/render-deploy`, commit, and push to GitHub
- [x] 11. Create PR: https://github.com/bmahajan18/ExpenseFlow/pull/1

### Deploy (user action via dashboards)
- [ ] 12. Create Render Web Service (root `Backend`, start `npm start`), set MONGO_URL + JWT_SECRET + CORS_ORIGIN
- [ ] 13. Set REACT_APP_API_URL to Render URL in Vercel and redeploy frontend
- [ ] 14. Test full flow: register/login/add expense
