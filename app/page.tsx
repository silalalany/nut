"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheck, FaGift, FaLine, FaPen, FaRegCopy, FaWandMagicSparkles } from "react-icons/fa6";
import { QUESTIONS, SURPRISE, answerText, buildTimeline, type Answers } from "./surprise-config";
import { Countdown } from "@/components/Countdown";
import { QuestionStep } from "@/components/QuestionStep";
import { Sky } from "@/components/Sky";
import { Timeline } from "@/components/Timeline";
import { burst, fireworks } from "@/components/celebrate";

type Stage = "gift" | "intro" | "quiz" | "done";

const spring = { type: "spring", stiffness: 300, damping: 30 } as const;
const page = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: spring },
  exit: { opacity: 0, y: -24, transition: { duration: 0.2 } },
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("gift");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const next = (i: number) => {
    if (i >= QUESTIONS.length - 1) {
      setStage("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
      fireworks();
      return;
    }
    // กันกดซ้ำแล้วข้ามสองข้อ
    setStep((s) => (s === i ? i + 1 : s));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = (i: number) => {
    if (i === 0) setStage("intro");
    else setStep(i - 1);
  };

  const q = QUESTIONS[step];

  return (
    <main className="relative flex flex-1 flex-col items-center px-5 py-10 text-white">
      <Sky />
      <AnimatePresence mode="wait">
        {stage === "gift" && (
          <motion.section key="gift" {...page} className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <p className="font-display text-xl text-white/80">มีของมาส่งให้ {SURPRISE.partnerName} 💌</p>
            <motion.button
              aria-label="เปิดกล่องของขวัญ"
              onClick={() => {
                burst();
                setStage("intro");
              }}
              animate={{ y: [0, -14, 0], rotate: [0, -4, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              whileTap={{ scale: 0.9 }}
              className="flex h-40 w-40 items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-pink-400 to-amber-300 text-7xl text-[#2a1240] shadow-[0_0_80px_-10px_rgba(244,114,182,0.7)]"
            >
              <FaGift />
            </motion.button>
            <p className="animate-pulse text-sm text-white/60">แตะกล่องเพื่อเปิด</p>
          </motion.section>
        )}

        {stage === "intro" && (
          <motion.section key="intro" {...page} className="flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-8 text-center">
            <div>
              <motion.p
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { ...spring, delay: 0.15 } }}
                className="text-6xl"
              >
                🎂🎆
              </motion.p>
              <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Happy Birthday
                </span>
                <br />
                {SURPRISE.partnerName}
              </h1>
              <p className="mt-2 text-white/70">& Happy New Year {SURPRISE.newYear}</p>
            </div>

            <p className="rounded-3xl border border-white/10 bg-white/5 p-6 leading-relaxed text-white/85 backdrop-blur-md">
              {SURPRISE.message}
            </p>

            <Countdown />

            <motion.div whileTap={{ scale: 0.96 }}>
              <Button
                size="lg"
                onPress={() => setStage("quiz")}
                className="rounded-full bg-gradient-to-r from-amber-300 to-pink-400 px-8 font-semibold text-[#2a1240]"
              >
                <FaWandMagicSparkles /> เริ่มตอบคำถาม ({QUESTIONS.length} ข้อ)
              </Button>
            </motion.div>
          </motion.section>
        )}

        {stage === "quiz" && (
          <motion.section key={`q-${q.id}`} {...page} className="w-full max-w-xl">
            <QuestionStep
              question={q}
              index={step}
              total={QUESTIONS.length}
              value={answers[q.id] ?? []}
              onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
              onNext={() => next(step)}
              onBack={() => back(step)}
            />
          </motion.section>
        )}

        {stage === "done" && (
          <motion.section key="done" {...page} className="w-full max-w-xl">
            <Summary
              answers={answers}
              onEdit={() => {
                setStep(0);
                setStage("quiz");
              }}
            />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

function Summary({ answers, onEdit }: { answers: Answers; onEdit: () => void }) {
  const [copied, setCopied] = useState(false);
  const timeline = buildTimeline(answers);
  const rows = QUESTIONS.map((q) => ({ q, text: answerText(q, answers) })).filter((r) => r.text);

  const message = [
    `🎂 คำตอบของ${SURPRISE.partnerName} คืนวันเกิด + เคาท์ดาวน์ 31 ธ.ค.`,
    ...rows.map((r) => `• ${r.q.short}: ${r.text}`),
    "",
    "เจอกัน 19:00 หน้าที่ทำงานนะ 💖",
  ].join("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, transition: { ...spring, delay: 0.1 } }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-pink-400 text-3xl text-[#2a1240]"
        >
          <FaCheck />
        </motion.div>
        <h2 className="mt-4 font-display text-3xl">ได้แพลนคืนนี้แล้ว!</h2>
        <p className="mt-1 text-sm text-white/70">อิฐจะจัดให้ตามนี้ทุกอย่าง</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/30 via-purple-500/25 to-pink-500/25 p-6 backdrop-blur-xl">
        <p className="mb-4 font-display text-lg text-amber-200">ไทม์ไลน์ 31 ธ.ค.</p>
        <Timeline items={timeline} />
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <p className="mb-3 font-display text-lg text-amber-200">คำตอบทั้งหมด</p>
        <dl className="flex flex-col gap-3">
          {rows.map(({ q, text }) => (
            <div key={q.id} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
              <dt className="text-xs text-white/55">{q.short}</dt>
              <dd className="whitespace-pre-line text-sm text-white/90">{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Countdown />

      <div className="flex flex-col gap-3 sm:flex-row">
        <motion.a
          whileTap={{ scale: 0.96 }}
          href={`https://line.me/R/share?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#06C755] px-6 py-3 font-semibold text-white"
        >
          <FaLine className="text-xl" /> ส่งคำตอบให้อิฐทาง LINE
        </motion.a>
        <motion.div whileTap={{ scale: 0.96 }} className="flex-1">
          <Button fullWidth size="lg" variant="secondary" onPress={copy} className="rounded-full bg-white/15 text-white">
            {copied ? <FaCheck /> : <FaRegCopy />} {copied ? "คัดลอกแล้ว" : "คัดลอกข้อความ"}
          </Button>
        </motion.div>
      </div>

      <button type="button" onClick={onEdit} className="mx-auto flex items-center gap-2 text-sm text-white/60 hover:text-white">
        <FaPen /> แก้คำตอบ
      </button>
    </div>
  );
}
