export type TimeOfDay = "fajr" | "morning" | "dhuhr" | "asr" | "maghrib" | "isha";

export function getTimeOfDay(date: Date): TimeOfDay {
  const h = date.getHours();
  if (h >= 4  && h < 7)  return "fajr";
  if (h >= 7  && h < 12) return "morning";
  if (h >= 12 && h < 15) return "dhuhr";
  if (h >= 15 && h < 18) return "asr";
  if (h >= 18 && h < 20) return "maghrib";
  return "isha";
}

export interface Prayer {
  name: string;
  time: string;
  hour: number;
  minute: number;
}

// Static times — Phase 2 will use adhan + city GPS
export const PRAYERS: Prayer[] = [
  { name: "Fajr",    time: "4:52 AM",  hour: 4,  minute: 52 },
  { name: "Dhuhr",   time: "12:14 PM", hour: 12, minute: 14 },
  { name: "Asr",     time: "3:38 PM",  hour: 15, minute: 38 },
  { name: "Maghrib", time: "6:44 PM",  hour: 18, minute: 44 },
  { name: "Isha",    time: "8:02 PM",  hour: 20, minute: 2  },
];

export function getNextPrayer(now: Date): Prayer {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return PRAYERS.find(p => p.hour * 60 + p.minute > nowMin) ?? PRAYERS[0];
}

export function getMinutesUntil(prayer: Prayer, now: Date): number {
  const pMin = prayer.hour * 60 + prayer.minute;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return pMin > nowMin ? pMin - nowMin : 1440 - nowMin + pMin;
}
