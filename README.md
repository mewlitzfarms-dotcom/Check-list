# Check-List Web App

This project now runs as a small web app server so you can access the checklist from phone and PC.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open from your PC:
   - `http://localhost:3000`
4. Open from your phone on the same network:
   - `http://<YOUR-PC-IP>:3000`
   - Example: `http://192.168.1.20:3000`

Submitted inspections are stored in:

- `data/submissions.jsonl` (one JSON record per line)

## Deploy for access from anywhere

Use any Node.js host (Railway, Render, Fly.io, etc.) and deploy this folder.

- Build command: `npm install`
- Start command: `npm start`
- Port: uses `PORT` environment variable automatically

After deployment, use the public HTTPS URL on phone or PC from anywhere.
# Check-list
# Check-list
