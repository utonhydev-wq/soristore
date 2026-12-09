import React, { useEffect, useState } from 'react';
import { ConciergeWidget } from './components/ConciergeWidget';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GoogleGIcon,
  InstagramIcon,
  MapPinIcon,
  MoonIcon,
  SolarArchBackdrop,
  SolarDivider,
  StarIcon,
  SunIcon,
  WhatsAppIcon,
} from './components/Icons';
import { OpeningHoursCard } from './components/OpeningHoursCard';
import { RevealSection } from './components/RevealSection';
import { buildWhatsAppUrl, LOOK_CATEGORIES, STORE_DATA } from './lib/storeData';
import { useStoreStatus } from './lib/storeHours';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('sori-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export default function App() {
  const statusInfo = useStoreStatus();
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHoursExpanded, setIsHoursExpanded] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  // Sync dark mode class, localStorage, and mobile status-bar theme-color
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#14110F' : '#FAF8F5');
    }

    try {
      window.localStorage.setItem('sori-theme', theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  // GPU-friendly top scroll progress bar (updates via rAF, renders with scaleX)
  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleHeroStatusClick = () => {
    setIsHoursExpanded(true);
    const target = document.getElementById('horarios');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STORE_DATA.addressFull);
      } else {
        const area = document.createElement('textarea');
        area.value = STORE_DATA.addressFull;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2400);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="relative min-h-[100dvh] bg-[#FAF8F5] text-[#1F1A17] selection:bg-[#E04A00]/15 selection:text-[#1F1A17] dark:bg-[#14110F] dark:text-[#F5EFE8] dark:selection:bg-[#F5B73B]/25 dark:selection:text-[#F5EFE8]">
      {/* Fixed 2px Solar Terracotta Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#EFE6DC]/60 dark:bg-[#2C241E]/80"
      >
        <div
          className="h-full w-full origin-left bg-[#E04A00] dark:bg-[#F5B73B]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Authorial 1px Solar Arch Line-Art Backdrop (overflow-hidden + pointer-events-none) */}
      <SolarArchBackdrop />

      {/* Main Centered Editorial Bio Site Column */}
      <div className="relative mx-auto w-full max-w-lg px-4 pb-32 pt-4 sm:px-6 sm:pt-7">
        {/* Discreet Top-Right Theme Switcher */}
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            aria-pressed={isDark}
            title={isDark ? 'Tema claro' : 'Tema escuro'}
            className="transition-interactive inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#EAE0D5] bg-white/90 px-3.5 text-[12.5px] font-medium text-[#5C524B] shadow-[0_2px_10px_-4px_rgba(31,26,23,0.1)] hover:-translate-y-0.5 hover:border-[#E04A00]/45 hover:text-[#1F1A17] active:scale-95 dark:border-[#352C26] dark:bg-[#1E1916]/90 dark:text-[#D5C9BF] dark:hover:border-[#F5B73B]/55 dark:hover:text-[#F5EFE8]"
          >
            {isDark ? (
              <>
                <SunIcon className="h-4 w-4 shrink-0 text-[#F5B73B]" />
                <span>Claro</span>
              </>
            ) : (
              <>
                <MoonIcon className="h-4 w-4 shrink-0 text-[#E04A00]" />
                <span>Escuro</span>
              </>
            )}
          </button>
        </div>

        {/* 1. HERO / FIRST FOLD (Zero-latency availability) */}
        <header className="flex flex-col items-center text-center">
          {/* Circular Brand Logo Emblem */}
          <div className="animate-solar-breathe relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-full border border-[#E7D8C7]/75 dark:border-[#3D322A]/85"
            />
            <div className="relative rounded-full bg-gradient-to-br from-[#F5B73B]/85 via-[#E04A00]/45 to-[#F5B73B]/75 p-[3px] shadow-[0_14px_32px_-14px_rgba(224,74,0,0.28)] dark:shadow-[0_16px_36px_-12px_rgba(224,74,0,0.38)]">
              <div className="rounded-full bg-[#FAF8F5] p-[3px] dark:bg-[#14110F]">
                <div className="aspect-square h-28 w-28 overflow-hidden rounded-full bg-[#E54B00] sm:h-32 sm:w-32">
                  {!logoFailed ? (
                    <img
                      src={STORE_DATA.logoUrl}
                      alt="Logotipo SORI STORE Moda Praia"
                      width={128}
                      height={128}
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoFailed(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#E04A00] text-[#F5B73B]">
                      <span className="font-serif text-2xl font-bold tracking-[0.12em]">
                        SORI
                      </span>
                      <span className="text-[10px] font-medium tracking-[0.26em]">
                        STORE
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full Brand Name (never truncated) & Subtle Subtitle */}
          <h1 className="mt-5 font-serif text-[2.05rem] font-bold leading-none tracking-[0.14em] text-[#1F1A17] dark:text-[#F5EFE8] sm:text-[2.4rem]">
            {STORE_DATA.brandName}
          </h1>
          <p className="mt-2 text-[13px] font-medium tracking-[0.22em] text-[#5C524B] dark:text-[#C4B8AE]">
            {STORE_DATA.segment}
          </p>

          {/* Live Automatic Open / Closed Clickable Pill */}
          <button
            type="button"
            onClick={handleHeroStatusClick}
            aria-label={`${statusInfo.badgeText}. Toque para ver os horários completos.`}
            className={`transition-interactive mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 text-center text-[13px] font-medium leading-snug hover:-translate-y-0.5 active:scale-[0.98] ${
              statusInfo.isOpen
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 dark:border-emerald-800/75 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:border-emerald-700'
                : 'border-red-200 bg-red-50 text-red-700 hover:border-red-300 dark:border-red-800/75 dark:bg-red-950/60 dark:text-red-300 dark:hover:border-red-700'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              <span
                className={`absolute inline-flex h-full w-full rounded-full ${
                  statusInfo.isOpen
                    ? 'animate-soft-pulse bg-emerald-500'
                    : 'animate-soft-pulse-slow bg-red-500'
                }`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  statusInfo.isOpen ? 'bg-[#10B981]' : 'bg-[#EF4444]'
                }`}
              />
            </span>
            <span className="tabular-nums">{statusInfo.badgeText}</span>
          </button>

          {/* Official Slogans */}
          <div className="mt-6 max-w-[34ch] space-y-1.5">
            <p className="font-serif text-[1.55rem] font-semibold italic leading-snug text-[#1F1A17] [text-wrap:balance] dark:text-[#F5EFE8] sm:text-[1.75rem]">
              “{STORE_DATA.sloganPrimary}”
            </p>
            <p className="text-[15px] leading-relaxed text-[#5C524B] dark:text-[#C4B8AE]">
              {STORE_DATA.sloganSecondary}
            </p>
          </div>

          {/* Primary Featured WhatsApp CTA (Zero mobile overflow, diagonal shimmer) */}
          <div className="mt-7 w-full">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-shimmer-track transition-interactive relative box-border flex min-h-[56px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#E04A00] px-5 py-3.5 text-center text-[15px] font-semibold leading-snug text-white shadow-[0_12px_28px_-10px_rgba(224,74,0,0.52)] hover:-translate-y-0.5 hover:bg-[#C84100] active:scale-[0.98] dark:shadow-[0_14px_32px_-10px_rgba(224,74,0,0.58)]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Atendimento no WhatsApp</span>
            </a>
          </div>
        </header>

        <main className="mt-8 space-y-5">
          {/* 2. ESCOLHA SEU LOOK SOLAR (Quick Category Shortcuts) */}
          <RevealSection delayMs={40}>
            <section
              aria-labelledby="categorias-heading"
              className="rounded-2xl border border-[#EFE6DC] bg-white px-4 py-5 shadow-[0_1px_2px_rgba(31,26,23,0.03),0_8px_24px_-14px_rgba(100,62,34,0.08)] dark:border-[#332B25] dark:bg-[#1E1916] dark:shadow-[0_1px_2px_rgba(0,0,0,0.28),0_10px_28px_-14px_rgba(0,0,0,0.45)] sm:px-5"
            >
              <div className="text-center">
                <h2
                  id="categorias-heading"
                  className="font-serif text-[1.35rem] font-semibold leading-tight text-[#1F1A17] dark:text-[#F5EFE8]"
                >
                  Escolha seu look solar
                </h2>
                <p className="mt-1 text-[13px] text-[#5C524B] dark:text-[#C4B8AE]">
                  Toque na categoria para ver peças disponíveis no WhatsApp
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {LOOK_CATEGORIES.map((category) => (
                  <a
                    key={category.id}
                    href={buildWhatsAppUrl(category.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-interactive inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#E9DDD0] bg-[#FAF8F5] px-4 py-2 text-[14px] font-medium text-[#1F1A17] hover:-translate-y-0.5 hover:border-[#E04A00]/55 hover:bg-white hover:text-[#E04A00] active:scale-[0.98] dark:border-[#3A3029] dark:bg-[#27211D] dark:text-[#F5EFE8] dark:hover:border-[#F5B73B]/55 dark:hover:bg-[#302823] dark:hover:text-[#F5B73B]"
                  >
                    <span>{category.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#9B8D80] dark:text-[#A5978B]" />
                  </a>
                ))}
              </div>
            </section>
          </RevealSection>

          {/* 3. AUTOMATIC LIVE OPENING HOURS ACCORDION */}
          <RevealSection delayMs={90}>
            <OpeningHoursCard
              statusInfo={statusInfo}
              isExpanded={isHoursExpanded}
              onToggle={() => setIsHoursExpanded((prev) => !prev)}
            />
          </RevealSection>

          <SolarDivider className="my-2" />

          {/* 4. DIRECT ACTION CARDS (Instagram, Physical Store Maps, Google Review) */}
          <section aria-label="Links principais da Sori Store" className="space-y-3.5">
            {/* Instagram Oficial */}
            <RevealSection delayMs={120}>
              <a
                href={STORE_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-interactive group flex min-h-[82px] w-full items-center justify-between gap-3.5 rounded-2xl border border-[#EFE6DC] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(31,26,23,0.03),0_8px_24px_-14px_rgba(100,62,34,0.08)] hover:-translate-y-0.5 hover:border-[#E04A00]/40 active:scale-[0.98] dark:border-[#332B25] dark:bg-[#1E1916] dark:shadow-[0_1px_2px_rgba(0,0,0,0.28),0_10px_28px_-14px_rgba(0,0,0,0.45)] dark:hover:border-[#F5B73B]/50 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F2E4D7] bg-[#FAF5EF] text-[#E04A00] dark:border-[#3E3229] dark:bg-[#27211D] dark:text-[#F5B73B]">
                    <InstagramIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[15px] font-semibold leading-snug text-[#1F1A17] dark:text-[#F5EFE8]">
                      Instagram Oficial
                    </h2>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#5C524B] dark:text-[#C4B8AE]">
                      <span className="font-medium text-[#1F1A17] dark:text-[#F5EFE8]">
                        {STORE_DATA.instagramHandle}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[#C8BCB0] dark:text-[#5B4F46]">
                        •
                      </span>
                      <span>{STORE_DATA.instagramFollowers}</span>
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#766B63] dark:text-[#9B8E84]">
                      Novidades diárias e inspirações de praia
                    </p>
                  </div>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#5C524B] group-hover:text-[#E04A00] dark:bg-[#27211D] dark:text-[#C4B8AE] dark:group-hover:text-[#F5B73B]">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </a>
            </RevealSection>

            {/* Como Chegar na Loja Física */}
            <RevealSection delayMs={160}>
              <div className="rounded-2xl border border-[#EFE6DC] bg-white p-4 shadow-[0_1px_2px_rgba(31,26,23,0.03),0_8px_24px_-14px_rgba(100,62,34,0.08)] dark:border-[#332B25] dark:bg-[#1E1916] dark:shadow-[0_1px_2px_rgba(0,0,0,0.28),0_10px_28px_-14px_rgba(0,0,0,0.45)] sm:p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F2E4D7] bg-[#FAF5EF] text-[#E04A00] dark:border-[#3E3229] dark:bg-[#27211D] dark:text-[#F5B73B]">
                    <MapPinIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] font-semibold leading-snug text-[#1F1A17] dark:text-[#F5EFE8]">
                      Como chegar na loja física
                    </h2>
                    <address className="mt-1 text-[13.5px] not-italic leading-relaxed text-[#5C524B] dark:text-[#C4B8AE]">
                      {STORE_DATA.addressFull}
                    </address>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <a
                    href={STORE_DATA.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-interactive box-border flex min-h-[46px] w-full flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#E5D7C8] bg-[#FAF8F5] px-4 py-2.5 text-center text-[14px] font-semibold leading-snug text-[#1F1A17] hover:-translate-y-0.5 hover:border-[#E04A00]/50 hover:bg-white hover:text-[#E04A00] active:scale-[0.98] dark:border-[#3A3029] dark:bg-[#27211D] dark:text-[#F5EFE8] dark:hover:border-[#F5B73B]/55 dark:hover:bg-[#302823] dark:hover:text-[#F5B73B]"
                  >
                    <MapPinIcon className="h-4 w-4 shrink-0 text-[#E04A00] dark:text-[#F5B73B]" />
                    <span>Abrir no Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="transition-interactive box-border flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#EFE6DC] bg-white px-4 py-2.5 text-center text-[13.5px] font-medium leading-snug text-[#5C524B] hover:-translate-y-0.5 hover:border-[#DCCBB8] hover:text-[#1F1A17] active:scale-[0.98] dark:border-[#332B25] dark:bg-[#191512] dark:text-[#C4B8AE] dark:hover:border-[#493D34] dark:hover:text-[#F5EFE8] sm:w-auto sm:shrink-0"
                  >
                    {addressCopied ? (
                      <>
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                        <span className="text-emerald-700 dark:text-emerald-300">
                          Endereço copiado
                        </span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4 shrink-0" />
                        <span>Copiar endereço</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </RevealSection>

            {/* Avalie a Sori Store no Google */}
            <RevealSection delayMs={200}>
              <a
                href={STORE_DATA.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-interactive group flex min-h-[82px] w-full items-center justify-between gap-3.5 rounded-2xl border border-[#EFE6DC] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(31,26,23,0.03),0_8px_24px_-14px_rgba(100,62,34,0.08)] hover:-translate-y-0.5 hover:border-[#F5B73B]/80 active:scale-[0.98] dark:border-[#332B25] dark:bg-[#1E1916] dark:shadow-[0_1px_2px_rgba(0,0,0,0.28),0_10px_28px_-14px_rgba(0,0,0,0.45)] dark:hover:border-[#F5B73B]/65 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#EFE6DC] bg-[#FAF8F5] dark:border-[#3A3029] dark:bg-[#27211D]">
                    <GoogleGIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <h2 className="text-[15px] font-semibold leading-snug text-[#1F1A17] dark:text-[#F5EFE8]">
                        Avalie a Sori Store no Google
                      </h2>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[13px] leading-snug">
                      <span className="tabular-nums font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
                        {STORE_DATA.googleRating}
                      </span>
                      <span
                        aria-label="Nota 5,0 de 5 estrelas no Google"
                        className="inline-flex items-center gap-0.5 text-[#D99B1E] dark:text-[#F5B73B]"
                      >
                        <StarIcon className="h-3.5 w-3.5" />
                        <StarIcon className="h-3.5 w-3.5" />
                        <StarIcon className="h-3.5 w-3.5" />
                        <StarIcon className="h-3.5 w-3.5" />
                        <StarIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[#5C524B] dark:text-[#C4B8AE]">no Google</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#766B63] dark:text-[#9B8E84]">
                      Conte como foi sua experiência com a nossa loja
                    </p>
                  </div>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#5C524B] group-hover:text-[#E04A00] dark:bg-[#27211D] dark:text-[#C4B8AE] dark:group-hover:text-[#F5B73B]">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </a>
            </RevealSection>
          </section>
        </main>

        {/* 5. CLEAN EDITORIAL FOOTER */}
        <footer className="mt-10 text-center">
          <SolarDivider className="mb-7 mt-0" />

          <p className="font-serif text-[1.3rem] font-bold tracking-[0.14em] text-[#1F1A17] dark:text-[#F5EFE8]">
            {STORE_DATA.brandName}
          </p>
          <p className="mt-1 text-[13px] text-[#5C524B] dark:text-[#C4B8AE]">
            {STORE_DATA.fullName}
          </p>
          <p className="mt-1 text-[12.5px] text-[#766B63] dark:text-[#9B8E84]">
            {STORE_DATA.addressShort} · {STORE_DATA.whatsappDisplay}
          </p>

          {/* Aligned Action Icons (44px x 44px minimum touch area) */}
          <nav
            aria-label="Canais oficiais da Sori Store"
            className="mt-5 flex items-center justify-center gap-3"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Sori Store"
              className="transition-interactive flex h-11 w-11 items-center justify-center rounded-full border border-[#EAE0D5] bg-white text-[#5C524B] hover:-translate-y-0.5 hover:border-[#E04A00]/50 hover:text-[#E04A00] active:scale-95 dark:border-[#352C26] dark:bg-[#1E1916] dark:text-[#C4B8AE] dark:hover:border-[#F5B73B]/55 dark:hover:text-[#F5B73B]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={STORE_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Sori Store"
              className="transition-interactive flex h-11 w-11 items-center justify-center rounded-full border border-[#EAE0D5] bg-white text-[#5C524B] hover:-translate-y-0.5 hover:border-[#E04A00]/50 hover:text-[#E04A00] active:scale-95 dark:border-[#352C26] dark:bg-[#1E1916] dark:text-[#C4B8AE] dark:hover:border-[#F5B73B]/55 dark:hover:text-[#F5B73B]"
            >
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={STORE_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Localização da Sori Store no Google Maps"
              className="transition-interactive flex h-11 w-11 items-center justify-center rounded-full border border-[#EAE0D5] bg-white text-[#5C524B] hover:-translate-y-0.5 hover:border-[#E04A00]/50 hover:text-[#E04A00] active:scale-95 dark:border-[#352C26] dark:bg-[#1E1916] dark:text-[#C4B8AE] dark:hover:border-[#F5B73B]/55 dark:hover:text-[#F5B73B]"
            >
              <MapPinIcon className="h-[18px] w-[18px]" />
            </a>
          </nav>

          <p className="mt-5 text-[11.5px] text-[#8A7E74] dark:text-[#86796E]">
            © {new Date().getFullYear()} {STORE_DATA.brandName}. Todos os direitos reservados.
          </p>
        </footer>
      </div>

      {/* 6. FLOATING STACK: Front-end Concierge + Pulsing WhatsApp */}
      <ConciergeWidget statusInfo={statusInfo} />
    </div>
  );
}
