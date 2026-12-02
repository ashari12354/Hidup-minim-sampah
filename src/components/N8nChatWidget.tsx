import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';

type WebhookMode = 'production' | 'test';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user' | 'error';
  content: string;
  timestamp: string;
}

const WEBHOOK_ID = '44d2148b-a1ec-48df-b024-286b4c1ba475';
const WEBHOOK_SHORT = '44d2148b';
const STORAGE_SESSION_KEY = 'niskala_n8n_session_v1';

const QUICK_PROMPTS = [
  'Cara mulai hidup minim sampah di rumah',
  'Rekomendasi produk dapur bebas plastik',
  'Tips mengompos sampah organik dapur',
];

function createSessionId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `nb_${Date.now()}_${randomPart}`;
}

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createInitialMessages(assistantTitle: string): ChatMessage[] {
  return [
    {
      id: 'welcome',
      role: 'assistant',
      content: `Halo! Saya terhubung dengan ${assistantTitle}. Tanyakan apa saja tentang gaya hidup minim sampah, prinsip 5R, atau produk ramah lingkungan Niskala Bumi.`,
      timestamp: getCurrentTimeLabel(),
    },
  ];
}

export function N8nChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<WebhookMode>('production');
  const [webhookDisplayName, setWebhookDisplayName] = useState<string>(
    `Webhook ${WEBHOOK_SHORT}`
  );
  const [sessionId, setSessionId] = useState<string>(() => {
    try {
      const existing = localStorage.getItem(STORAGE_SESSION_KEY);
      if (existing && /^[a-zA-Z0-9_-]{4,64}$/.test(existing)) {
        return existing;
      }
    } catch {
      // Ignore storage access errors
    }
    return createSessionId();
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    createInitialMessages(`Webhook ${WEBHOOK_SHORT}`)
  );
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SESSION_KEY, sessionId);
    } catch {
      // Ignore storage write errors
    }
  }, [sessionId]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [isOpen, messages.length, isSending]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLastFailedPrompt(null);
    setIsSending(true);

    try {
      const response = await fetch('/api/n8n-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          mode,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        webhookName?: string | null;
        error?: string;
      };

      if (!response.ok || data.error) {
        setLastFailedPrompt(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            role: 'error',
            content:
              data.error ||
              'Gagal menerima respons dari webhook n8n. Silakan coba kembali.',
            timestamp: getCurrentTimeLabel(),
          },
        ]);
        return;
      }

      if (data.webhookName) {
        setWebhookDisplayName(data.webhookName);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot_${Date.now()}`,
          role: 'assistant',
          content: data.reply || 'Webhook berhasil merespons tanpa isi teks.',
          timestamp: getCurrentTimeLabel(),
        },
      ]);
    } catch {
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'error',
          content:
            'Koneksi ke server chat terputus. Periksa jaringan Anda lalu coba kirim ulang.',
          timestamp: getCurrentTimeLabel(),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleResetChat = () => {
    const nextSession = createSessionId();
    setSessionId(nextSession);
    setLastFailedPrompt(null);
    setMessages(createInitialMessages(webhookDisplayName));
  };

  const activeEndpointPath =
    mode === 'production'
      ? `webhook/${WEBHOOK_ID}`
      : `webhook-test/${WEBHOOK_ID}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          role="dialog"
          aria-label={`Chat asisten ${webhookDisplayName}`}
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[min(560px,calc(100vh-7rem))] bg-[#F7F8F5] rounded-xl border border-[#15221B]/15 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Chat Header */}
          <div className="px-5 py-4 bg-white border-b border-[#15221B]/10">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold text-[#15221B] truncate">
                  {webhookDisplayName}
                </h2>
                <p
                  className="mt-0.5 font-mono text-[11px] text-[#4C5B52] truncate"
                  title={`https://automation-n8n.rfvt8h.easypanel.host/${activeEndpointPath}`}
                >
                  POST · {activeEndpointPath}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label="Mulai sesi percakapan baru"
                  title="Sesi baru"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4C5B52] hover:text-[#15221B] hover:bg-[#EEF1EC] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup panel chat"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4C5B52] hover:text-[#15221B] hover:bg-[#EEF1EC] transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Mode Switcher: Production vs Test Webhook */}
            <div
              role="group"
              aria-label="Pilih endpoint webhook n8n"
              className="mt-3 grid grid-cols-2 gap-1 p-1 bg-[#EEF1EC] rounded-lg"
            >
              <button
                type="button"
                onClick={() => setMode('production')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'production'
                    ? 'bg-white text-[#15221B] shadow-xs'
                    : 'text-[#4C5B52] hover:text-[#15221B]'
                }`}
              >
                Production URL
              </button>
              <button
                type="button"
                onClick={() => setMode('test')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'test'
                    ? 'bg-white text-[#15221B] shadow-xs'
                    : 'text-[#4C5B52] hover:text-[#15221B]'
                }`}
              >
                Test URL
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isError = msg.role === 'error';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'bg-[#1B4332] text-[#F7F8F5]'
                        : isError
                          ? 'bg-[#FEF2F2] text-[#991B1B] border border-[#991B1B]/20'
                          : 'bg-white text-[#15221B] border border-[#15221B]/10'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className="mt-1 px-1 text-[11px] font-mono tabular-nums text-[#4C5B52]">
                    {isUser ? 'Anda' : isError ? 'Peringatan' : webhookDisplayName} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isSending && (
              <div className="flex flex-col items-start">
                <div className="rounded-xl px-4 py-3 text-sm bg-white text-[#4C5B52] border border-[#15221B]/10">
                  Menunggu balasan dari {mode === 'production' ? 'webhook' : 'webhook-test'}...
                </div>
              </div>
            )}

            {lastFailedPrompt && !isSending && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => void sendMessage(lastFailedPrompt)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-[#15221B]/15 text-[#15221B] hover:bg-[#EEF1EC] transition-colors whitespace-nowrap"
                >
                  Coba Kirim Ulang
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMode((prev) => (prev === 'production' ? 'test' : 'production'))
                  }
                  className="px-3 py-1.5 text-xs font-medium rounded-lg text-[#1B4332] hover:underline whitespace-nowrap"
                >
                  Beralih ke {mode === 'production' ? 'Test URL' : 'Production URL'}
                </button>
              </div>
            )}

            {/* Quick starter suggestions before user sends first message */}
            {messages.length === 1 && !isSending && (
              <div className="pt-2 space-y-1.5">
                <p className="text-xs text-[#4C5B52] px-1">Pertanyaan cepat</p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-3.5 py-2.5 rounded-lg bg-white border border-[#15221B]/10 text-xs sm:text-sm text-[#15221B] hover:border-[#1B4332] hover:bg-[#EEF1EC]/60 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#15221B]/10 flex items-center gap-2"
          >
            <label htmlFor="n8n-chat-input" className="sr-only">
              Tulis pesan untuk asisten
            </label>
            <input
              ref={inputRef}
              id="n8n-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isSending}
              placeholder="Tulis pesan untuk asisten..."
              className="flex-1 h-11 px-3.5 rounded-lg bg-[#F7F8F5] border border-[#15221B]/15 text-sm text-[#15221B] placeholder:text-[#4C5B52]/70 focus:outline-none focus:border-[#1B4332] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              aria-label="Kirim pesan"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-[#1B4332] text-[#F7F8F5] hover:bg-[#133124] disabled:opacity-45 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup asisten chat' : `Buka chat ${webhookDisplayName}`}
        className="inline-flex items-center gap-2.5 px-4 py-3 min-h-[44px] rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium shadow-lg hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Tutup Chat</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{webhookDisplayName}</span>
          </>
        )}
      </button>
    </div>
  );
}
