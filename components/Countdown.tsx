"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SURPRISE } from "@/app/surprise-config";
import { useNow } from "./useNow";

const START = new Date(SURPRISE.startAt).getTime();
const NEW_YEAR = new Date(SURPRISE.newYearAt).getTime();

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    วัน: Math.floor(s / 86400),
    ชั่วโมง: Math.floor((s % 86400) / 3600),
    นาที: Math.floor((s % 3600) / 60),
    วินาที: s % 60,
  };
}

export function Countdown() {
  const now = useNow();

  if (now === null) {
    return <div className="h-[104px]" aria-hidden />;
  }

  if (now >= NEW_YEAR) {
    return (
      <p className="font-display text-2xl text-amber-200">
        🎆 Happy New Year {SURPRISE.newYear} & Happy Birthday 🎂
      </p>
    );
  }

  const beforeStart = now < START;
  const label = beforeStart
    ? "นับถอยหลังถึงเวลาเลิกงาน 19:00 น. วันที่ 31 ธ.ค."
    : `คืนนี้แหละ! อีกนิดเดียวจะถึงปี ${SURPRISE.newYear}`;
  const parts = split((beforeStart ? START : NEW_YEAR) - now);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-white/70">{label}</p>
      <div className="flex gap-2 sm:gap-3">
        {Object.entries(parts).map(([unit, value]) => (
          <div
            key={unit}
            className="flex w-16 flex-col items-center rounded-2xl border border-white/10 bg-white/10 py-2 backdrop-blur-md sm:w-20"
          >
            <div className="relative h-9 overflow-hidden sm:h-10">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={value}
                  initial={{ y: -24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 24, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="block font-display text-3xl tabular-nums text-amber-200 sm:text-4xl"
                >
                  {String(value).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="text-xs text-white/60">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
