import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const API_URL = 'https://script.google.com/macros/s/AKfycbwG_8saF25eDXyB-yfh9HEn9be4YjaSLznys1GmvmGTM6o7daNAW4ffDQGayVbHcxm4/exec';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Backend proxy endpoint to fetch Google Apps Script data server-side
  app.get('/api/tickets', async (req, res) => {
    try {
      console.log(`[Server Proxy] Requesting data from Google Apps Script: ${API_URL}`);
      
      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Accept': 'application/json, text/plain, */*',
        },
        redirect: 'follow',
      });

      if (!response.ok) {
        console.error(`[Server Proxy] HTTP Error: ${response.status} ${response.statusText}`);
        return res.status(response.status).json({
          error: `Google Apps Script returned HTTP ${response.status}: ${response.statusText}`,
        });
      }

      const text = await response.text();
      
      // If Google Apps Script redirects to login or HTML page
      if (text.trim().startsWith('<') || text.includes('ServiceLogin') || text.includes('AccountChooser')) {
        console.error('[Server Proxy] Google Apps Script returned Google Login HTML page.');
        return res.status(403).json({
          error: 'Google Apps Script requires authentication. In your Google Apps Script editor, click "Deploy" > "Manage deployments", and ensure "Who has access" is set to "Anyone".',
        });
      }

      let data: unknown;
      try {
        data = JSON.parse(text);
        return res.json(data);
      } catch (parseErr) {
        console.error('[Server Proxy] Received non-JSON response from Apps Script:', text.slice(0, 150));
        return res.status(502).json({
          error: `Invalid response format from Apps Script. Received: ${text.slice(0, 100)}`,
        });
      }
    } catch (err: any) {
      console.error('[Server Proxy Error]:', err?.message || err);
      return res.status(500).json({
        error: err.message || 'Failed to connect to Google Apps Script endpoint.',
      });
    }
  });

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
