import React from 'react';
import { StoreStatusInfo } from '../lib/storeHours';
import { ChevronDownIcon, ClockIcon } from './Icons';

interface OpeningHoursCardProps {
  statusInfo: StoreStatusInfo;
  isExpanded: boolean;
  onToggle: () => void;
}

export function OpeningHoursCard({
  statusInfo,
  isExpanded,
  onToggle,
}: OpeningHoursCardProps) {
  const { isOpen, statusLabel, detailLabel, todayHours, schedule } = statusInfo;

  return (
    <section
      id="horarios"
      aria-labelledby="horarios-heading"
      className="scroll-mt-6 rounded-2xl border border-[#EFE6DC] bg-white shadow-[0_1px_2px_rgba(31,26,23,0.03),0_8px_24px_-14px_rgba(100,62,34,0.08)] dark:border-[#332B25] dark:bg-[#1E1916] dark:shadow-[0_1px_2px_rgba(0,0,0,0.28),0_10px_28px_-14px_rgba(0,0,0,0.45)]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls="horarios-lista"
        className="transition-interactive group flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-3.5 rounded-2xl px-4 py-4 text-left hover:bg-[#FCFBF9] active:scale-[0.99] dark:hover:bg-[#241E1B] sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              isOpen
                ? 'border-emerald-200/80 bg-emerald-50/75 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-red-200/80 bg-red-50/75 text-red-700 dark:border-red-800/70 dark:bg-red-950/60 dark:text-red-300'
            }`}
          >
            <ClockIcon className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h2
              id="horarios-heading"
              className="text-[15px] font-semibold leading-snug text-[#1F1A17] dark:text-[#F5EFE8]"
            >
              Horário de funcionamento
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] leading-snug">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  isOpen
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-red-700 dark:text-red-300'
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full ${
                      isOpen
                        ? 'animate-soft-pulse bg-emerald-500'
                        : 'animate-soft-pulse-slow bg-red-500'
                    }`}
                  />
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      isOpen ? 'bg-[#10B981]' : 'bg-[#EF4444]'
                    }`}
                  />
                </span>
                {statusLabel}
              </span>
              <span aria-hidden="true" className="text-[#C8BCB0] dark:text-[#5B4F46]">
                •
              </span>
              <span className="tabular-nums text-[#5C524B] dark:text-[#C4B8AE]">
                {isOpen ? todayHours : detailLabel}
              </span>
            </div>
          </div>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#5C524B] group-hover:text-[#1F1A17] dark:bg-[#27211D] dark:text-[#C4B8AE] dark:group-hover:text-[#F5EFE8]">
          <ChevronDownIcon
            className={`transition-chevron h-4 w-4 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}
          />
        </span>
      </button>

      <div
        id="horarios-lista"
        role="region"
        aria-labelledby="horarios-heading"
        className={`transition-accordion overflow-hidden ${
          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#F3ECE4] px-4 pb-4 pt-3 dark:border-[#2E2621] sm:px-5 sm:pb-5">
            <ul className="space-y-1.5">
              {schedule.map((day) => (
                <li
                  key={day.dayIndex}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[14px] ${
                    day.isToday
                      ? 'bg-[#FAF8F5] font-semibold text-[#1F1A17] dark:bg-[#27211D] dark:text-[#F5EFE8]'
                      : 'text-[#5C524B] dark:text-[#C4B8AE]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{day.label}</span>
                    {day.isToday && (
                      <span className="text-[11px] font-semibold tracking-wide text-[#E04A00] dark:text-[#F5B73B]">
                        · Hoje
                      </span>
                    )}
                  </span>
                  <span
                    className={`tabular-nums ${
                      day.isClosedDay
                        ? 'font-medium text-red-700/85 dark:text-red-300'
                        : day.isToday
                        ? 'text-[#1F1A17] dark:text-[#F5EFE8]'
                        : 'text-[#5C524B] dark:text-[#C4B8AE]'
                    }`}
                  >
                    {day.hours}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 px-3 text-[12px] text-[#766B63] dark:text-[#9B8E84]">
              Horário oficial de Brasília (fuso America/Sao_Paulo).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
