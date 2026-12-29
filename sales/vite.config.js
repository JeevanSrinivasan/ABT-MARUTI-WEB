import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEMO_STORE_PATH = path.resolve(__dirname, '.abt-demo-store.json');
const MAX_BODY_BYTES = 25 * 1024 * 1024;

function readDemoStore() {
  try {
    if (!fs.existsSync(DEMO_STORE_PATH)) return null;
    const raw = fs.readFileSync(DEMO_STORE_PATH, 'utf8');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function writeDemoStore(payload) {
  const safePayload = {
    content:
      payload?.content && typeof payload.content === 'object'
        ? payload.content
        : null,
    enquiries: Array.isArray(payload?.enquiries) ? payload.enquiries : null,
    updatedAt: Number(payload?.updatedAt) || Date.now(),
  };
  fs.writeFileSync(DEMO_STORE_PATH, JSON.stringify(safePayload), 'utf8');
  return safePayload;
}

function clearDemoStore() {
  try {
    if (fs.existsSync(DEMO_STORE_PATH)) {
      fs.unlinkSync(DEMO_STORE_PATH);
    }
  } catch {
    // Ignore file unlink errors in local demo mode
  }
}

function createAbtStoreMiddleware() {
  return (req, res, next) => {
    const reqUrl = (req.url || '').split('?')[0];
    if (reqUrl !== '/__abt_store') {
      next();
      return;
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'GET') {
      const store = readDemoStore();
      if (!store || (!store.content && !store.enquiries)) {
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            hasData: false,
            content: null,
            enquiries: null,
            updatedAt: 0,
          })
        );
        return;
      }
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          hasData: true,
          content: store.content || null,
          enquiries: store.enquiries || null,
          updatedAt: store.updatedAt || 0,
        })
      );
      return;
    }

    if (req.method === 'POST') {
      const chunks = [];
      let totalBytes = 0;
      let aborted = false;

      req.on('data', (chunk) => {
        if (aborted) return;
        totalBytes += chunk.length;
        if (totalBytes > MAX_BODY_BYTES) {
          aborted = true;
          res.statusCode = 413;
          res.end(JSON.stringify({ ok: false, error: 'Payload too large' }));
          return;
        }
        chunks.push(chunk);
      });

      req.on('end', () => {
        if (aborted) return;
        try {
          const rawBody = Buffer.concat(chunks).toString('utf8');
          const parsed = JSON.parse(rawBody || '{}');
          const saved = writeDemoStore(parsed);
          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true, updatedAt: saved.updatedAt }));
        } catch {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: 'Invalid JSON body' }));
        }
      });
      return;
    }

    if (req.method === 'DELETE') {
      clearDemoStore();
      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true, updatedAt: 0 }));
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  };
}

function abtLocalDemoSyncPlugin() {
  return {
    name: 'abt-local-demo-sync',
    configureServer(server) {
      server.middlewares.use(createAbtStoreMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createAbtStoreMiddleware());
    },
  };
}

export default defineConfig({
  plugins: [react(), abtLocalDemoSyncPlugin()],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../shared'),
      '@true-value': path.resolve(__dirname, '../true-value/src'),
    },
  },
  server: {
    port: 5173,
    watch: {
      ignored: ['**/.abt-demo-store.json'],
    },
    fs: {
      allow: [path.resolve(__dirname, '..')],
    },
  },
});
