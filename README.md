# GunDB Relay Server for Chat-D

A lightweight GunDB relay/peer server ready to deploy on **Railway**.

## What it does

- Runs a GunDB WebSocket relay that your Chat-D dApp connects to
- Persists data to disk (`radata/` directory) so messages survive restarts
- Exposes `/health` for Railway's health-check monitoring
- Full CORS support so the dApp can connect from any origin

---

## Deploy to Railway (step-by-step)

### Option A — Deploy from GitHub (recommended)

1. Push the `gun-relay-server/` folder to a **separate GitHub repo**  
   (or use a monorepo and set the root directory in Railway).

2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**.

3. Select the repo. Railway auto-detects `package.json` and runs `npm start`.

4. **Set the root directory** (if monorepo):  
   In the service settings, set **Root Directory** to `gun-relay-server`.

5. Railway assigns a public URL like:  
   `https://gun-relay-server-production.up.railway.app`

6. **(Optional but recommended)** Add a **Volume** to persist data:  
   - Go to your service → **Volumes** → **Add Volume**  
   - Mount path: `/app/radata`  
   - This keeps GunDB data across redeploys.

7. Update your dApp's [src/gun.js](../src/gun.js) `DEFAULT_PEERS` with the Railway URL:
   ```js
   'https://<your-service>.up.railway.app/gun'
   ```

### Option B — Deploy with Railway CLI

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Create project
railway init

# Deploy
cd gun-relay-server
railway up
```

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT`   | `8765`  | Railway sets this automatically |

---

## Local Development

```bash
cd gun-relay-server
npm install
npm start
# Relay available at http://localhost:8765/gun
```

---

## Verify Deployment

After deploying, test:

```bash
# Health check
curl https://<your-service>.up.railway.app/health

# Expected response:
# {"status":"ok","gun":true,"uptime":123.456,"timestamp":"2026-02-24T..."}
```

Your Chat-D dApp will automatically connect to this relay via the WebSocket endpoint at `/gun`.
