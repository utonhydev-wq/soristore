import { useEffect, useState } from 'react';

export type StoreOpenState = 'open' | 'closed';

export interface DaySchedule {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  dayIndex: number;
  label: string;
  hours: string;
  isClosedDay: boolean;
  isToday: boolean;
}

export interface StoreStatusInfo {
  status: StoreOpenState;
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  badgeText: string;
  todayDayIndex: number;
  todayLabel: string;
  todayHours: string;
  schedule: DaySchedule[];
}

const TIME_ZONE = 'America/Sao_Paulo';
const OPEN_HOUR = 9;
const CLOSE_HOUR = 18;

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const BASE_SCHEDULE: Array<{ dayIndex: number; label: string; hours: string; isClosedDay: boolean }> = [
  { dayIndex: 1, label: 'Segunda-feira', hours: '09:00 – 18:00', isClosedDay: false },
  { dayIndex: 2, label: 'Terça-feira', hours: '09:00 – 18:00', isClosedDay: false },
  { dayIndex: 3, label: 'Quarta-feira', hours: '09:00 – 18:00', isClosedDay: false },
  { dayIndex: 4, label: 'Quinta-feira', hours: '09:00 – 18:00', isClosedDay: false },
  { dayIndex: 5, label: 'Sexta-feira', hours: '09:00 – 18:00', isClosedDay: false },
  { dayIndex: 6, label: 'Sábado', hours: '09:00 – 18:00', isClosedDay: false },
  { dayIndex: 0, label: 'Domingo', hours: 'Fechada', isClosedDay: true },
];

function getSaoPauloParts(now: Date): { dayIndex: number; hour: number; minute: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const hour = rawHour === 24 ? 0 : rawHour;
  const dayIndex = WEEKDAY_MAP[weekdayStr] ?? 1;

  return { dayIndex, hour, minute };
}

/**
 * Centralized real-time store status evaluator in America/Sao_Paulo timezone.
 * Rules:
 * - Mon–Sat 09:00 to 18:00 -> OPEN ("Aberta agora • Fecha às 18:00")
 * - Mon–Sat before 09:00 -> CLOSED ("Fechada agora • Abre hoje às 09:00")
 * - Mon–Fri from 18:00 -> CLOSED ("Fechada agora • Abre amanhã às 09:00")
 * - Sat from 18:00 or Sunday all day -> CLOSED ("Fechada agora • Abre segunda às 09:00")
 */
export function getStoreStatus(now: Date = new Date()): StoreStatusInfo {
  const { dayIndex, hour } = getSaoPauloParts(now);
  const isSunday = dayIndex === 0;
  const isSaturday = dayIndex === 6;

  let status: StoreOpenState = 'closed';
  let statusLabel = 'Fechada agora';
  let detailLabel = 'Abre segunda às 09:00';

  if (!isSunday && hour >= OPEN_HOUR && hour < CLOSE_HOUR) {
    status = 'open';
    statusLabel = 'Aberta agora';
    detailLabel = 'Fecha às 18:00';
  } else if (!isSunday && hour < OPEN_HOUR) {
    status = 'closed';
    statusLabel = 'Fechada agora';
    detailLabel = 'Abre hoje às 09:00';
  } else if (!isSunday && !isSaturday && hour >= CLOSE_HOUR) {
    status = 'closed';
    statusLabel = 'Fechada agora';
    detailLabel = 'Abre amanhã às 09:00';
  } else {
    status = 'closed';
    statusLabel = 'Fechada agora';
    detailLabel = 'Abre segunda às 09:00';
  }

  const schedule: DaySchedule[] = BASE_SCHEDULE.map((item) => ({
    ...item,
    isToday: item.dayIndex === dayIndex,
  }));

  const todayItem = schedule.find((item) => item.isToday) ?? schedule[0];

  return {
    status,
    isOpen: status === 'open',
    statusLabel,
    detailLabel,
    badgeText: `${statusLabel} • ${detailLabel}`,
    todayDayIndex: dayIndex,
    todayLabel: todayItem.label,
    todayHours: todayItem.hours,
    schedule,
  };
}

/**
 * React hook synced with America/Sao_Paulo clock, auto-updating every 30s
 * and immediately on tab visibility return.
 */
export function useStoreStatus(): StoreStatusInfo {
  const [statusInfo, setStatusInfo] = useState<StoreStatusInfo>(() => getStoreStatus());

  useEffect(() => {
    const sync = () => setStatusInfo(getStoreStatus());
    const intervalId = window.setInterval(sync, 30_000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        sync();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return statusInfo;
}
