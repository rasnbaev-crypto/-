import { FormEvent, useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/store';

interface ChatBotWidgetProps {
  lang: Language;
  t: TranslationDictionary;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

export function ChatBotWidget({ lang, t }: ChatBotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const whatsappUrl = getWhatsAppUrl(t.whatsappTemplates.greeting);

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = [...messages.filter((m) => !m.isError), userMessage].map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev.filter((m) => !m.isError), userMessage]);
    setInputValue('');
    setLastFailedPrompt(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historyForApi, lang }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Chat request failed');
      }

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: t.chatbot.errorFallback,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || isLoading) return;
    setMessages((prev) => prev.filter((m) => !m.isError && m.text !== lastFailedPrompt));
    void sendMessage(lastFailedPrompt);
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <section
          aria-label={t.chatbot.title}
          className="fixed inset-x-3 bottom-20 z-40 flex max-h-[72vh] flex-col overflow-hidden rounded-2xl border border-[#E5E2DC] bg-white shadow-2xl sm:inset-x-auto sm:bottom-20 sm:right-4 sm:w-[390px]"
        >
          {/* Chat Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#E4DFD6] bg-[#181615] px-4 py-3.5 text-white">
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8C5A3C]/25 text-[#E8CBB8]">
                <Bot className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-serif-display text-base font-semibold leading-tight">
                  {t.chatbot.title}
                </h2>
                <p className="mt-0.5 text-xs text-white/75">{t.chatbot.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t.chatbot.closeLabel}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F5F2] px-4 py-4">
            {/* Initial Greeting */}
            <div className="max-w-[88%] rounded-xl rounded-tl-sm border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#141413]">
              {t.chatbot.welcomeMessage}
            </div>

            {/* Starter Quick Questions (shown before user sends first message) */}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {t.chatbot.quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    className="min-h-[36px] rounded-lg border border-[#E5E2DC] bg-white px-3 py-1.5 text-left text-xs font-medium text-[#141413] transition-colors hover:border-[#141413]/40 hover:bg-[#F2F0EC]"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-tr-sm bg-[#141413] text-white'
                      : msg.isError
                        ? 'rounded-tl-sm border border-red-200 bg-red-50 text-red-900'
                        : 'rounded-tl-sm border border-[#E5E2DC] bg-white text-[#141413]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.isError && lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#141413] underline underline-offset-4 hover:text-[#575551]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{t.chatbot.retryLabel}</span>
                  </button>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start">
                <div className="rounded-xl rounded-tl-sm border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-xs font-medium text-[#6B6760]">
                  {t.chatbot.thinkingLabel}
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* WhatsApp Handoff Bar */}
          <div className="border-t border-[#E5E2DC] bg-white px-4 py-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E6B45] hover:underline hover:underline-offset-4"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t.chatbot.whatsappHandoff}</span>
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#E5E2DC] bg-white p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.chatbot.inputPlaceholder}
              disabled={isLoading}
              className="min-h-[42px] flex-1 rounded-lg border border-[#E5E2DC] bg-[#F9F8F6] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#8E8A82] focus:border-[#141413] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || inputValue.trim().length === 0}
              aria-label={t.chatbot.sendLabel}
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg bg-[#141413] text-white transition-colors hover:bg-[#2B2A28] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      {/* Compact Bottom-Right Dock: Online Bot + WhatsApp (single 48px row) */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={t.chatbot.buttonLabel}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141413] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#2B2A28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
        >
          {isOpen ? (
            <X className="h-4 w-4 shrink-0" />
          ) : (
            <Bot className="h-4 w-4 shrink-0" />
          )}
          <span className="whitespace-nowrap">{t.chatbot.buttonLabel}</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.footer.whatsappLink}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1E6B45] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#175536] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B45]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span className="hidden whitespace-nowrap sm:inline">{t.footer.floatingWhatsapp}</span>
        </a>
      </div>
    </>
  );
}
