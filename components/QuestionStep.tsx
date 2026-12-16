"use client";

import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaCheck } from "react-icons/fa6";
import type { Question } from "@/app/surprise-config";

type Props = {
  question: Question;
  index: number;
  total: number;
  value: string[];
  onChange: (value: string[]) => void;
  onNext: () => void;
  onBack: () => void;
};

export function QuestionStep({ question: q, index, total, value, onChange, onNext, onBack }: Props) {
  const pick = (v: string) => {
    if (q.kind === "single") {
      onChange([v]);
      setTimeout(onNext, 350);
      return;
    }
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  };

  const canNext = q.optional || (q.kind === "text" ? (value[0] ?? "").trim() !== "" : value.length > 0);
  const isLast = index === total - 1;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>
            ข้อ {index + 1} / {total}
          </span>
          <span>{q.short}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-amber-300 to-pink-400"
            initial={false}
            animate={{ width: `${((index + 1) / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
          />
        </div>
      </div>

      <header className="text-center">
        <h2 className="font-display text-3xl leading-snug">{q.title}</h2>
        {q.subtitle && <p className="mt-2 text-sm text-white/70">{q.subtitle}</p>}
      </header>

      {q.kind === "text" ? (
        <textarea
          autoFocus
          value={value[0] ?? ""}
          onChange={(e) => onChange([e.target.value])}
          rows={4}
          placeholder={q.placeholder}
          className="rounded-3xl border border-white/15 bg-white/10 p-5 text-white placeholder:text-white/40 focus:border-pink-300 focus:outline-none"
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {q.options!.map((o, i) => {
            const on = value.includes(o.value);
            const wide = q.options!.length % 2 === 1 && i === q.options!.length - 1;
            return (
              <motion.button
                key={o.value}
                type="button"
                onClick={() => pick(o.value)}
                aria-pressed={on}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`relative flex flex-col items-center gap-1 rounded-2xl border p-4 text-center backdrop-blur-xl transition-colors ${
                  wide ? "col-span-2" : ""
                } ${on ? "border-pink-300 bg-pink-400/25" : "border-white/10 bg-white/10 hover:bg-white/15"}`}
              >
                {on && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-pink-400 text-[10px] text-[#2a1240]">
                    <FaCheck />
                  </span>
                )}
                <span className="text-4xl leading-none">{o.emoji}</span>
                <span className="mt-1 text-sm font-medium text-white">{o.label}</span>
                {o.hint && <span className="text-xs text-white/60">{o.hint}</span>}
              </motion.button>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-3">
        <button type="button" onClick={onBack} className="flex items-center gap-2 px-2 text-sm text-white/60 hover:text-white">
          <FaArrowLeft /> ย้อนกลับ
        </button>
        {q.kind !== "single" && (
          <motion.div whileTap={{ scale: 0.96 }} className="ml-auto">
            <Button
              size="lg"
              isDisabled={!canNext}
              onPress={onNext}
              className="rounded-full bg-gradient-to-r from-amber-300 to-pink-400 px-8 font-semibold text-[#2a1240]"
            >
              {q.optional && q.kind === "text" && !(value[0] ?? "").trim()
                ? "ข้าม"
                : isLast
                  ? "ดูสรุป"
                  : "ถัดไป"}{" "}
              <FaArrowRight />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
