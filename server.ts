import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { forwardToN8nWebhook, WEBHOOK_ID } from './lib/n8nWebhook.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/n8n-chat/config', (_req: Request, res: Response) => {
    res.json({
      webhookId: WEBHOOK_ID,
      modes: {
        production: {
          label: 'Production',
          endpointLabel: `webhook/${WEBHOOK_ID}`,
        },
        test: {
          label: 'Test',
          endpointLabel: `webhook-test/${WEBHOOK_ID}`,
        },
      },
    });
  });

  app.post('/api/n8n-chat', async (req: Request, res: Response) => {
    const result = await forwardToN8nWebhook(
      req.body as Record<string, unknown> | undefined
    );
    res.status(result.status).json(result.body);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Niskala Bumi server listening on http://0.0.0.0:${port}`);
  });
}

createServer();
