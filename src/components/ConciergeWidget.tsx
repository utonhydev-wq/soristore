import React, { useEffect, useRef, useState } from 'react';
import {
  ConciergeAction,
  getConciergeReply,
  QUICK_REPLY_CHIPS,
} from '../lib/conciergeAgent';
import { buildWhatsAppUrl, STORE_DATA } from '../lib/storeData';
import { StoreStatusInfo } from '../lib/storeHours';
import {
  ArrowUpRightIcon,
  CloseIcon,
  InstagramIcon,
  MapPinIcon,
  SendIcon,
  SolarChatIcon,
  StarIcon,
  WhatsAppIcon,
} from './Icons';

interface ChatMessage {
  id: string;
  sender: 'store' | 'user';
  text: string;
  action?: ConciergeAction;
}

interface ConciergeWidgetProps {
  statusInfo: StoreStatusInfo;
}

export function ConciergeWidget({ statusInfo }: ConciergeWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'store',
      text: 'Olá! Bem-vinda à Sori Store. Como posso ajudar você hoje? Escolha um atalho abaixo ou escreva sua dúvida.',
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendUserMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = getConciergeReply(trimmed);
    const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${nowId}`, sender: 'user', text: trimmed },
      { id: `s-${nowId}`, sender: 'store', text: reply.text, action: reply.action },
    ]);
    setInputValue('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    sendUserMessage(inputValue);
  };

  const renderActionIcon = (variant: ConciergeAction['variant']) => {
    switch (variant) {
      case 'whatsapp':
        return <WhatsAppIcon className="h-4 w-4 shrink-0" />;
      case 'maps':
        return <MapPinIcon className="h-4 w-4 shrink-0" />;
      case 'instagram':
        return <InstagramIcon className="h-4 w-4 shrink-0" />;
      case 'review':
        return <StarIcon className="h-4 w-4 shrink-0" />;
    }
  };

  return (
    <div className="floating-safe-bottom fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6">
      {/* Front-End Customer Service Panel */}
      {isOpen && (
        <aside
          role="dialog"
          aria-label="Atendimento Sori Store"
          className="animate-chat-panel-in flex max-h-[70dvh] w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#E7DACD] bg-white shadow-[0_20px_50px_-12px_rgba(31,26,23,0.22)] dark:border-[#3A3029] dark:bg-[#1E1916] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.68)]"
        >
          {/* Chat Header */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#EFE6DC] bg-[#FAF8F5] px-4 py-3 dark:border-[#332B25] dark:bg-[#191512]">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#F5B73B]/70 bg-[#E04A00]">
                <img
                  src={STORE_DATA.logoUrl}
                  alt="SORI STORE"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold leading-tight text-[#1F1A17] dark:text-[#F5EFE8]">
                  Atendimento Sori Store
                </p>
                <p
                  className={`mt-0.5 flex items-center gap-1.5 text-[12px] font-medium ${
                    statusInfo.isOpen
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-red-700 dark:text-red-300'
                  }`}
                >
                  <span
                    className={`inline-block h-2 w-2 shrink-0 rounded-full ${
                      statusInfo.isOpen ? 'bg-[#10B981]' : 'bg-[#EF4444]'
                    }`}
                  />
                  <span className="truncate">{statusInfo.statusLabel}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar atendimento"
              className="transition-interactive flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5C524B] hover:bg-[#EFE6DC]/70 hover:text-[#1F1A17] active:scale-95 dark:text-[#C4B8AE] dark:hover:bg-[#2B241F] dark:hover:text-[#F5EFE8]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Messages Feed + Inline Quick-Reply Chips at End of Conversation */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#FAF8F5]/75 px-4 py-4 dark:bg-[#14110F]/85">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'rounded-br-md bg-[#E04A00] text-white'
                      : 'rounded-bl-md border border-[#EFE6DC] bg-white text-[#1F1A17] dark:border-[#332B25] dark:bg-[#221D19] dark:text-[#F5EFE8]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.action && (
                  <a
                    href={msg.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-interactive mt-2 inline-flex min-h-[44px] max-w-[92%] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center text-[13px] font-semibold leading-snug active:scale-[0.98] ${
                      msg.action.variant === 'whatsapp'
                        ? 'bg-[#E04A00] text-white hover:bg-[#C84100]'
                        : 'border border-[#E7DACD] bg-white text-[#1F1A17] hover:border-[#E04A00]/50 dark:border-[#3A3029] dark:bg-[#27211D] dark:text-[#F5EFE8] dark:hover:border-[#F5B73B]/50'
                    }`}
                  >
                    {renderActionIcon(msg.action.variant)}
                    <span>{msg.action.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 opacity-80" />
                  </a>
                )}
              </div>
            ))}

            {/* Quick-reply Chips inside scrollable flow (scrolls naturally with conversation) */}
            <div className="pt-2">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_REPLY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendUserMessage(chip)}
                    className="transition-interactive min-h-[36px] cursor-pointer rounded-full border border-[#E5D8CA] bg-white px-3 py-1.5 text-[12px] font-medium text-[#4D443E] hover:border-[#E04A00]/45 hover:text-[#1F1A17] active:scale-[0.97] dark:border-[#3A3029] dark:bg-[#221D19] dark:text-[#D5C9BF] dark:hover:border-[#F5B73B]/50 dark:hover:bg-[#2C2520] dark:hover:text-[#F5EFE8]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div ref={scrollEndRef} />
          </div>

          {/* Fixed Input Form (16px strictly to prevent iOS Safari zoom) */}
          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-[#EFE6DC] bg-white px-3 py-2.5 dark:border-[#332B25] dark:bg-[#1E1916]"
          >
            <label htmlFor="sori-chat-input" className="sr-only">
              Digite sua dúvida para a Sori Store
            </label>
            <input
              id="sori-chat-input"
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escreva sua dúvida..."
              autoComplete="off"
              className="min-h-[44px] flex-1 rounded-xl border border-[#EAE0D5] bg-[#FAF8F5] px-3.5 py-2 text-[16px] text-[#1F1A17] placeholder:text-[#867B73] focus:border-[#E04A00] focus:bg-white focus:outline-none dark:border-[#3A3029] dark:bg-[#14110F] dark:text-[#F5EFE8] dark:placeholder:text-[#8E8176] dark:focus:border-[#F5B73B] dark:focus:bg-[#191512]"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              disabled={!inputValue.trim()}
              className="transition-interactive flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#E04A00] text-white hover:bg-[#C84100] active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <SendIcon className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}

      {/* Vertical Floating Stack: Concierge on top, WhatsApp below */}
      <div className="flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Fechar atendimento Sori Store' : 'Abrir atendimento Sori Store'}
          title="Atendimento Sori Store"
          className="transition-interactive flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full border border-[#E7D8C9] bg-white text-[#1F1A17] shadow-[0_8px_24px_-6px_rgba(31,26,23,0.18)] hover:-translate-y-0.5 hover:border-[#E04A00]/50 hover:text-[#E04A00] active:scale-95 dark:border-[#3D332B] dark:bg-[#221D19] dark:text-[#F5EFE8] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.55)] dark:hover:border-[#F5B73B]/60 dark:hover:text-[#F5B73B]"
        >
          {isOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <SolarChatIcon className="h-[22px] w-[22px]" />
          )}
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Sori Store no WhatsApp"
          title="WhatsApp Sori Store"
          className="transition-interactive relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1C8E4B] text-white shadow-[0_10px_28px_-6px_rgba(28,142,75,0.48)] hover:-translate-y-0.5 hover:bg-[#167A3F] active:scale-95"
        >
          <span
            aria-hidden="true"
            className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#1C8E4B]"
          />
          <WhatsAppIcon className="relative h-[26px] w-[26px]" />
        </a>
      </div>
    </div>
  );
}
