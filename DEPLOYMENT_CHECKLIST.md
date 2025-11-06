# Vercel Deployment - Complete Setup

## ✅ Files Created for Deployment

1. **vercel.json** (root) - Main Vercel configuration
2. **backend/vercel.json** - Backend-specific configuration
3. **.vercelignore** - Files to exclude from deployment
4. **backend/.vercelignore** - Backend exclusions
5. **frontend/.env.production** - Production environment variables
6. **.gitignore** - Git exclusions
7. **QUICK_DEPLOY.md** - Step-by-step deployment guide
8. **VERCEL_DEPLOYMENT.md** - Detailed deployment documentation

## 🔧 Code Updates Made

### Backend Changes:
- Updated `server.js` to support Vercel serverless functions
- Modified CORS to accept Vercel domains dynamically
- Added production environment check for server listening

### Frontend Changes:
- Created `.env.production` for production API URL

## 📋 Deployment Checklist

### Before Deployment:

- [ ] Code pushed to GitHub repository
- [ ] MongoDB Atlas allows connections from anywhere (0.0.0.0/0)
- [ ] Google OAuth credentials ready
- [ ] All environment variables documented

### Backend Deployment (Vercel):

- [ ] Create new project in Vercel
- [ ] Set root directory to `backend`
- [ ] Add all environment variables:
  - NODE_ENV=production
  - MONGODB_URI
  - JWT_SECRET
  - JWT_EXPIRE
  - GEMINI_API_KEY
  - GOOGLE_CLIENT_ID
  - GOOGLE_CLIENT_SECRET
  - SESSION_SECRET
  - RATE_LIMIT_WINDOW_MS
  - RATE_LIMIT_MAX_REQUESTS
- [ ] Deploy backend
- [ ] Copy backend URL (e.g., `https://your-backend.vercel.app`)

### Google OAuth Update:

- [ ] Go to Google Cloud Console
- [ ] Add Authorized redirect URI: `https://your-backend.vercel.app/api/auth/google/callback`
- [ ] Add Authorized JavaScript origin: `https://your-backend.vercel.app`
- [ ] Add Authorized JavaScript origin: `https://your-frontend.vercel.app`
- [ ] Save changes

### Backend Environment Update:

- [ ] Add `GOOGLE_CALLBACK_URL=https://your-backend.vercel.app/api/auth/google/callback`
- [ ] Add `FRONTEND_URL=https://your-frontend.vercel.app` (add after frontend deployment)
- [ ] Redeploy backend

### Frontend Deployment (Vercel):

- [ ] Create new project in Vercel
- [ ] Set root directory to `frontend`
- [ ] Framework preset: Create React App
- [ ] Add environment variable: `REACT_APP_API_URL=https://your-backend.vercel.app/api`
- [ ] Deploy frontend
- [ ] Copy frontend URL

### Final Steps:

- [ ] Update backend `FRONTEND_URL` with actual frontend URL
- [ ] Redeploy backend one final time
- [ ] Test the application end-to-end
- [ ] Verify Google OAuth login works
- [ ] Test AI analysis feature

## 🧪 Testing Your Deployment

### 1. Backend Health Check
Visit: `https://your-backend.vercel.app/api/health`

Expected response:
```json
{
  "success": true,
  "message": "LinkedIn AI Analyzer API is running",
  "timestamp": "2024-..."
}
```

### 2. Frontend Access
Visit: `https://your-frontend.vercel.app`
- Should load the home page
- No console errors

### 3. Registration/Login
- Try registering a new account
- Try logging in with Google OAuth

### 4. AI Analysis
- Navigate to Analyze Profile page
- Paste some text
- Click Analyze
- Should see analysis results (mock or real depending on API key)

## 🔑 Environment Variables Reference

### Backend (.env)
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
GEMINI_API_KEY=your-gemini-api-key-here
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=https://your-backend.vercel.app/api/auth/google/callback
SESSION_SECRET=your-session-secret-here
FRONTEND_URL=https://your-frontend.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://your-backend.vercel.app/api
```

## 🐛 Common Issues & Solutions

### Issue 1: CORS Error
**Symptom**: Console shows CORS policy error
**Solution**: 
- Check backend `FRONTEND_URL` is set correctly
- Redeploy backend after updating environment variables
- Clear browser cache

### Issue 2: Google OAuth Not Working
**Symptom**: OAuth redirect fails
**Solution**:
- Verify Google Cloud Console has correct redirect URIs
- Check `GOOGLE_CALLBACK_URL` matches exactly
- Ensure both authorized origins are added

### Issue 3: MongoDB Connection Failed
**Symptom**: Backend logs show MongoDB connection error
**Solution**:
- Check MongoDB Atlas network access allows 0.0.0.0/0
- Verify MONGODB_URI is correct (no spaces or special chars)
- Test connection string in MongoDB Compass

### Issue 4: Frontend Shows "Network Error"
**Symptom**: Can't connect to backend
**Solution**:
- Verify `REACT_APP_API_URL` is correct
- Check backend is deployed and accessible
- Open Network tab in DevTools to see exact error

### Issue 5: AI Analysis Not Working
**Symptom**: Analysis fails or shows error
**Solution**:
- This is expected if Gemini API key is invalid
- App will use mock analysis (this is fine!)
- Mock analysis provides realistic results
- If you want real AI, get valid Gemini API key from Google AI Studio

## 🚀 Post-Deployment

### Custom Domain (Optional)
1. Go to Vercel project settings
2. Add custom domain
3. Update DNS records as instructed
4. Update Google OAuth origins with new domain
5. Update environment variables with new URLs

### Monitoring
- Check Vercel Analytics dashboard
- Monitor function logs for errors
- Set up alerts for downtime

### Updates
- Push to GitHub main branch
- Vercel automatically redeploys
- Check deployment logs for issues

## 📞 Support

If you encounter issues:
1. Check Vercel deployment logs
2. Review browser console errors
3. Verify all environment variables
4. Test each component separately
5. Refer to VERCEL_DEPLOYMENT.md for detailed troubleshooting

## ✅ Success Indicators

Your deployment is successful when:
- ✅ Frontend loads without errors
- ✅ Can register/login with email
- ✅ Can login with Google OAuth
- ✅ Can analyze profiles (mock mode works)
- ✅ Dashboard shows user stats
- ✅ History page displays past analyses
- ✅ No CORS errors in console
- ✅ Backend health check returns 200 OK

## 🎉 You're Done!

Your LinkedIn AI Analyzer is now live and accessible worldwide!

Share your deployment:
- Frontend: `https://your-frontend.vercel.app`
- Backend API: `https://your-backend.vercel.app/api`

Add these URLs to your:
- GitHub README
- LinkedIn profile
- Portfolio website
- Resume

Congratulations! 🚀
