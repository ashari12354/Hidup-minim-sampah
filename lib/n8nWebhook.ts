const DEFAULT_PRODUCTION_WEBHOOK =
  'https://automation-n8n.rfvt8h.easypanel.host/webhook/44d2148b-a1ec-48df-b024-286b4c1ba475';
const DEFAULT_TEST_WEBHOOK =
  'https://automation-n8n.rfvt8h.easypanel.host/webhook-test/44d2148b-a1ec-48df-b024-286b4c1ba475';

const ALLOWED_HOST = 'automation-n8n.rfvt8h.easypanel.host';
export const WEBHOOK_ID = '44d2148b-a1ec-48df-b024-286b4c1ba475';

function resolveAllowedWebhookUrl(envValue: string | undefined, fallbackUrl: string): string {
  const candidate = envValue?.trim() || fallbackUrl;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' && parsed.hostname === ALLOWED_HOST) {
      return parsed.toString();
    }
  } catch {
    // Fall back to verified default endpoint
  }
  return fallbackUrl;
}

export function getWebhookUrls() {
  return {
    production: resolveAllowedWebhookUrl(
      process.env.N8N_WEBHOOK_PRODUCTION_URL,
      DEFAULT_PRODUCTION_WEBHOOK
    ),
    test: resolveAllowedWebhookUrl(
      process.env.N8N_WEBHOOK_TEST_URL,
      DEFAULT_TEST_WEBHOOK
    ),
  } as const;
}

function extractReplyFromPayload(payload: unknown): {
  reply: string | null;
  webhookName: string | null;
} {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return { reply: trimmed || null, webhookName: null };
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const extracted = extractReplyFromPayload(item);
      if (extracted.reply) {
        return extracted;
      }
    }
    return { reply: null, webhookName: null };
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;

    const nameKeys = ['webhookName', 'assistantName', 'botName', 'agentName', 'sender', 'title', 'name'];
    let webhookName: string | null = null;
    for (const key of nameKeys) {
      const val = record[key];
      if (typeof val === 'string' && val.trim().length > 0 && val.trim().length <= 80) {
        webhookName = val.trim();
        break;
      }
    }

    const replyKeys = [
      'output',
      'response',
      'reply',
      'message',
      'text',
      'answer',
      'content',
      'result',
    ];
    for (const key of replyKeys) {
      const val = record[key];
      if (typeof val === 'string' && val.trim().length > 0) {
        return { reply: val.trim(), webhookName };
      }
    }

    if (record.data !== undefined) {
      const nested = extractReplyFromPayload(record.data);
      if (nested.reply) {
        return {
          reply: nested.reply,
          webhookName: webhookName || nested.webhookName,
        };
      }
    }

    if (record.json !== undefined) {
      const nested = extractReplyFromPayload(record.json);
      if (nested.reply) {
        return {
          reply: nested.reply,
          webhookName: webhookName || nested.webhookName,
        };
      }
    }
  }

  return { reply: null, webhookName: null };
}

export interface N8nProxyResult {
  status: number;
  body: Record<string, unknown>;
}

export async function forwardToN8nWebhook(
  body: Record<string, unknown> | undefined
): Promise<N8nProxyResult> {
  const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
  const rawMode = body?.mode === 'test' ? 'test' : 'production';
  const rawSessionId =
    typeof body?.sessionId === 'string' && /^[a-zA-Z0-9_-]{4,64}$/.test(body.sessionId)
      ? body.sessionId
      : `nb_${Date.now()}`;

  if (!rawMessage) {
    return { status: 400, body: { error: 'Pesan tidak boleh kosong.' } };
  }

  if (rawMessage.length > 2000) {
    return {
      status: 400,
      body: { error: 'Pesan terlalu panjang (maksimal 2.000 karakter).' },
    };
  }

  const webhookUrls = getWebhookUrls();
  const targetUrl = webhookUrls[rawMode];
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  try {
    const upstream = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',
      },
      body: JSON.stringify({
        chatInput: rawMessage,
        message: rawMessage,
        text: rawMessage,
        sessionId: rawSessionId,
        action: 'sendMessage',
        mode: rawMode,
        webhookId: WEBHOOK_ID,
        source: 'niskala-bumi-landing',
        timestamp: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const contentType = upstream.headers.get('content-type') || '';
    const rawText = await upstream.text();

    if (!upstream.ok) {
      let upstreamDetail = '';
      try {
        const parsedErr = JSON.parse(rawText) as Record<string, unknown>;
        if (typeof parsedErr.message === 'string') {
          upstreamDetail = parsedErr.message;
        } else if (typeof parsedErr.hint === 'string') {
          upstreamDetail = parsedErr.hint;
        }
      } catch {
        upstreamDetail = rawText.slice(0, 180);
      }

      const friendlyError =
        rawMode === 'test' && upstream.status === 404
          ? 'Webhook Test n8n belum aktif. Klik "Execute workflow" atau "Listen for test event" di editor n8n lalu kirim ulang pesan.'
          : rawMode === 'production' && upstream.status === 404
            ? 'Webhook Production n8n tidak ditemukan (404). Pastikan workflow n8n sudah diaktifkan (Active).'
            : `Webhook n8n merespons dengan status ${upstream.status}${upstreamDetail ? `: ${upstreamDetail}` : ''}.`;

      return {
        status: 502,
        body: {
          error: friendlyError,
          upstreamStatus: upstream.status,
        },
      };
    }

    if (!rawText.trim()) {
      return {
        status: 200,
        body: {
          reply:
            'Pesan diterima oleh webhook n8n, namun belum ada isi balasan. Pastikan node "Respond to Webhook" mengembalikan teks atau JSON.',
          webhookName: null,
          mode: rawMode,
        },
      };
    }

    let parsedPayload: unknown = rawText;
    if (
      contentType.includes('application/json') ||
      rawText.trim().startsWith('{') ||
      rawText.trim().startsWith('[')
    ) {
      try {
        parsedPayload = JSON.parse(rawText);
      } catch {
        parsedPayload = rawText;
      }
    }

    const { reply, webhookName } = extractReplyFromPayload(parsedPayload);

    return {
      status: 200,
      body: {
        reply:
          reply ||
          (typeof parsedPayload === 'string'
            ? parsedPayload
            : JSON.stringify(parsedPayload, null, 2)),
        webhookName,
        mode: rawMode,
      },
    };
  } catch (error) {
    clearTimeout(timeoutId);
    const isTimeout = error instanceof Error && error.name === 'AbortError';
    return {
      status: isTimeout ? 504 : 502,
      body: {
        error: isTimeout
          ? 'Permintaan ke webhook n8n melebihi batas waktu (30 detik). Silakan coba lagi.'
          : 'Tidak dapat terhubung ke server webhook n8n. Periksa koneksi atau status workflow n8n Anda.',
      },
    };
  }
}
