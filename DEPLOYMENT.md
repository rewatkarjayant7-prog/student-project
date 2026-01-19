# CityMate Deployment Guide

This guide outlines the steps to deploy the CityMate application to production.

## 1. Database Deployment (MongoDB Atlas)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create an account.
2. Create a new Cluster (the free tier is sufficient).
3. Whitelist your IP address and create a database user (username/password).
4. Get the **Connection String**: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/citymate?retryWrites=true&w=majority`
5. Save this URI for your backend configuration.

## 2. Backend Deployment (Render.com)
We'll use Render for the Node.js/Express server.

1. Push your code to a GitHub repository.
2. Log in to [Render](https://render.com/).
3. Create a **New Web Service**.
4. Connect your GitHub repository.
5. Configuration:
    - **Root Directory:** `server`
    - **Build Command:** `npm install`
    - **Start Command:** `npm start` (Make sure your `package.json` has a start script: `"start": "node server.js"`)
6. **Environment Variables:**
    - `MONGO_URI`: (Paste connection string from Step 1)
    - `JWT_SECRET`: (Set a strong secret key)
    - `NODE_ENV`: `production`
7. Click **Deploy Web Service**.

## 3. Frontend Deployment (Vercel)
We'll use Vercel for the Next.js client.

1. Log in to [Vercel](https://vercel.com/).
2. Click **Add New > Project**.
3. Import your GitHub repository.
4. Configuration:
    - **Root Directory:** `client`
5. **Environment Variables** (if needed):
    - If you hardcoded the backend URL (`http://localhost:5000`) in your React components, you **MUST** update them to your deployed backend URL (e.g., `https://citymate-api.onrender.com`).
    - *Tip:* Use `NEXT_PUBLIC_API_URL` in `.env.local` and `process.env.NEXT_PUBLIC_API_URL` in your axios calls.
6. Click **Deploy**.

## 4. Final Configuration
1. Once Frontend is deployed, get the Vercel URL (e.g., `https://citymate.vercel.app`).
2. Go back to your **Backend** (Render) Dashboard.
3. Update the **CORS** configuration in `server.js` if necessary to allow requests only from your Vercel domain.
   ```javascript
   app.use(cors({ origin: 'https://citymate.vercel.app' }));
   ```
4. Redeploy Backend if you made changes.

## 5. Verification
- Open your Vercel URL.
- Try registering a new user.
- Check if data loads correctly from the backend.
