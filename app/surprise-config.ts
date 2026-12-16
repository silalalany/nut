// แก้ข้อมูลทั้งหมดของเว็บได้ที่ไฟล์นี้ไฟล์เดียว

export const SURPRISE = {
  /** ชื่อเล่นแฟน (โชว์บนหน้าแรก) */
  partnerName: "นัทฐา",
  /** ชื่อเรา */
  myName: "อิฐ",
  /** ข้อความหน้าแรก */
  message:
    "ปีนี้วันเกิดนัทตรงกับวันสุดท้ายของปีพอดี อิฐเลยอยากให้คืนนี้เป็นคืนที่ดีที่สุดของปี เลิกงานทุ่มนึงปุ๊บ ไม่ต้องคิดอะไรเลย ที่เหลืออิฐจัดการเอง แค่ตอบคำถามสั้นๆ ไม่กี่ข้อ แล้วอิฐจะจัดคืนนั้นให้ตามที่นัทเลือก",
  /** เวลาเลิกงาน = เวลาเริ่มแพลน (เวลาไทย) */
  startAt: "2026-12-31T19:00:00+07:00",
  /** เที่ยงคืนปีใหม่ */
  newYearAt: "2027-01-01T00:00:00+07:00",
  newYear: 2027,
};

export type Option = { value: string; emoji: string; label: string; hint?: string };

export type Question = {
  id: string;
  /** ชื่อสั้นในหน้าสรุป / ข้อความ LINE */
  short: string;
  title: string;
  subtitle?: string;
  /** single = เลือกได้ข้อเดียว, multi = เลือกได้หลายข้อ, text = พิมพ์เอง */
  kind: "single" | "multi" | "text";
  options?: Option[];
  placeholder?: string;
  /** ข้ามได้ */
  optional?: boolean;
};

export type Answers = Record<string, string[]>;

export const QUESTIONS: Question[] = [
  {
    id: "dinner_place",
    short: "มื้อเย็น",
    title: "มื้อเย็นคืนนี้ อยากกินที่ไหน?",
    subtitle: "ได้กินแน่นอน ไม่ต้องห่วง 😋",
    kind: "single",
    options: [
      { value: "rooftop", emoji: "🌃", label: "ร้านวิวสูง รูฟท็อป", hint: "เห็นไฟทั้งเมือง" },
      { value: "river", emoji: "🌊", label: "ร้านริมแม่น้ำ", hint: "ลมเย็น วิวเรือ" },
      { value: "cozy", emoji: "🕯️", label: "ร้านบรรยากาศดี เงียบๆ", hint: "คุยกันได้ยาวๆ" },
      { value: "usual", emoji: "📍", label: "ร้านประจำของเรา", hint: "อร่อยชัวร์" },
      { value: "condo", emoji: "🏢", label: "กินที่คอนโด", hint: "อิฐจัดโต๊ะ เตรียมของโปรดรอไว้" },
    ],
  },
  {
    id: "food_style",
    short: "สไตล์อาหาร",
    title: "อยากกินอาหารสไตล์ไหน?",
    subtitle: "เลือกได้หลายอย่าง",
    kind: "multi",
    options: [
      { value: "thai", emoji: "🍲", label: "อาหารไทย" },
      { value: "japanese", emoji: "🍣", label: "ญี่ปุ่น" },
      { value: "bbq", emoji: "🥩", label: "ปิ้งย่าง เกาหลี" },
      { value: "italian", emoji: "🍝", label: "อิตาเลียน สเต็ก" },
      { value: "shabu", emoji: "🥘", label: "ชาบู สุกี้" },
      { value: "seafood", emoji: "🦐", label: "ซีฟู้ด" },
      { value: "mookata", emoji: "🔥", label: "หมูกระทะ" },
      { value: "fastfood", emoji: "🍔", label: "ฟาสต์ฟู้ดก็ได้" },
    ],
  },
  {
    id: "hunger",
    short: "ระดับความหิว",
    title: "เลิกงานมา คาดว่าจะหิวระดับไหน?",
    kind: "single",
    options: [
      { value: "little", emoji: "🙂", label: "หิวนิดๆ" },
      { value: "normal", emoji: "😋", label: "หิวกำลังดี" },
      { value: "very", emoji: "🤤", label: "หิวมาก กินช้างได้" },
      { value: "snack", emoji: "🥐", label: "ขอขนมรองท้องในรถก่อน" },
    ],
  },
  {
    id: "drink",
    short: "เครื่องดื่ม",
    title: "ดื่มอะไรฉลองดี?",
    subtitle: "เลือกได้หลายอย่าง",
    kind: "multi",
    options: [
      { value: "wine", emoji: "🍷", label: "ไวน์" },
      { value: "cocktail", emoji: "🍸", label: "ค็อกเทล" },
      { value: "beer", emoji: "🍺", label: "เบียร์" },
      { value: "sparkling", emoji: "🍾", label: "สปาร์กลิ้ง" },
      { value: "milktea", emoji: "🧋", label: "ชานม ม็อกเทล" },
      { value: "water", emoji: "💧", label: "น้ำเปล่าพอ" },
    ],
  },
  {
    id: "cake",
    short: "เค้กวันเกิด",
    title: "เค้กวันเกิดรสอะไรดี?",
    kind: "single",
    options: [
      { value: "choc", emoji: "🍫", label: "ช็อกโกแลต" },
      { value: "straw", emoji: "🍓", label: "สตรอว์เบอร์รี" },
      { value: "tea", emoji: "🍵", label: "ชาเขียว ชาไทย" },
      { value: "coconut", emoji: "🥥", label: "มะพร้าว ใบเตย" },
      { value: "cheese", emoji: "🧀", label: "ชีสเค้ก" },
      { value: "none", emoji: "🍮", label: "ไม่เอาเค้ก ขอขนมอื่น" },
    ],
  },
  {
    id: "after",
    short: "หลังมื้อเย็น",
    title: "กินเสร็จแล้ว ไปต่อที่ไหน?",
    kind: "single",
    options: [
      { value: "festival", emoji: "🎡", label: "ไปงานเคาท์ดาวน์", hint: "สตรีทฟู้ด ดนตรีสด" },
      { value: "walk", emoji: "🌉", label: "เดินเล่นริมน้ำ", hint: "ย่อยอาหาร ชมไฟ" },
      { value: "movie", emoji: "🎬", label: "กลับคอนโดดูหนัง", hint: "ห่มผ้าผืนเดียวกัน" },
      { value: "hotel", emoji: "🏨", label: "ค้างโรงแรมวิวพลุ", hint: "อิฐแพ็กกระเป๋าให้" },
      { value: "drive", emoji: "🚗", label: "ขับรถเล่น ฟังเพลง", hint: "ชมไฟทั้งเมือง" },
    ],
  },
  {
    id: "countdown",
    short: "ตอนเที่ยงคืน",
    title: "ตอนเที่ยงคืน อยากอยู่ตรงไหน?",
    kind: "single",
    options: [
      { value: "fireworks", emoji: "🎆", label: "ใกล้พลุที่สุด" },
      { value: "balcony", emoji: "🏙️", label: "ระเบียงคอนโด" },
      { value: "stage", emoji: "🎤", label: "หน้าเวทีคอนเสิร์ต" },
      { value: "bed", emoji: "🛏️", label: "บนเตียง ดูพลุผ่านจอ" },
      { value: "quiet", emoji: "🤫", label: "ที่เงียบๆ แค่สองคน" },
    ],
  },
  {
    id: "music",
    short: "เพลงในรถ",
    title: "เพลงในรถคืนนี้ แนวไหน?",
    kind: "single",
    options: [
      { value: "thai", emoji: "🇹🇭", label: "ป๊อปไทย" },
      { value: "kpop", emoji: "🇰🇷", label: "K-pop" },
      { value: "inter", emoji: "🌎", label: "เพลงสากล" },
      { value: "acoustic", emoji: "🎸", label: "อะคูสติก ฟังสบาย" },
      { value: "dance", emoji: "🎉", label: "เพลงแดนซ์ ปลุกพลัง" },
    ],
  },
  {
    id: "outfit",
    short: "ชุดคู่",
    title: "อยากแต่งชุดโทนเดียวกันไหม?",
    kind: "single",
    options: [
      { value: "white", emoji: "⚪", label: "โทนขาว" },
      { value: "black", emoji: "⚫", label: "โทนดำ" },
      { value: "red", emoji: "🔴", label: "โทนแดง รับปีใหม่" },
      { value: "gold", emoji: "✨", label: "วิบวับ ทอง เงิน" },
      { value: "free", emoji: "👕", label: "ใส่ตามสบาย" },
    ],
  },
  {
    id: "flower",
    short: "ดอกไม้",
    title: "อยากได้ดอกไม้ไหม?",
    kind: "single",
    options: [
      { value: "rose", emoji: "🌹", label: "กุหลาบ" },
      { value: "tulip", emoji: "🌷", label: "ทิวลิป" },
      { value: "sunflower", emoji: "🌻", label: "ทานตะวัน" },
      { value: "mix", emoji: "💐", label: "ช่อรวม แล้วแต่อิฐ" },
      { value: "none", emoji: "🍬", label: "ไม่เอาดอกไม้ ขอขนมแทน" },
    ],
  },
  {
    id: "photo",
    short: "ถ่ายรูป",
    title: "คืนนี้อยากถ่ายรูปแบบไหน?",
    kind: "single",
    options: [
      { value: "lots", emoji: "📸", label: "ถ่ายเยอะๆ ทุกช็อต" },
      { value: "selfie", emoji: "🤳", label: "เซลฟี่คู่พอ" },
      { value: "film", emoji: "🎞️", label: "กล้องฟิล์ม โพลารอยด์" },
      { value: "none", emoji: "🙈", label: "ไม่เน้นถ่ายรูป" },
    ],
  },
  {
    id: "morning",
    short: "เช้า 1 ม.ค.",
    title: "เช้าวันที่ 1 ม.ค. อยากทำอะไร?",
    kind: "single",
    options: [
      { value: "sleep", emoji: "😴", label: "นอนยาวถึงเที่ยง" },
      { value: "merit", emoji: "🙏", label: "ตักบาตร ทำบุญ" },
      { value: "brunch", emoji: "🥞", label: "ไปกินบรันช์" },
      { value: "cafe", emoji: "☕", label: "คาเฟ่ชิลๆ" },
      { value: "family", emoji: "🏡", label: "ไปหาครอบครัว" },
    ],
  },
  {
    id: "wish_2027",
    short: "ปี 2027 อยากทำด้วยกัน",
    title: "ปี 2027 อยากทำอะไรด้วยกันบ้าง?",
    subtitle: "พิมพ์ได้หลายอย่าง",
    kind: "text",
    placeholder: "เช่น ไปเที่ยวญี่ปุ่น, เลี้ยงแมว, วิ่งมินิมาราธอน...",
    optional: true,
  },
  {
    id: "extra",
    short: "ขอเพิ่ม",
    title: "มีอะไรอยากขอเพิ่มในคืนนั้นไหม?",
    subtitle: "ไม่มีก็กดข้ามได้",
    kind: "text",
    placeholder: "เช่น ขอเทียนเลข 31, อยากใส่ชุดใหม่...",
    optional: true,
  },
];

export type TimelineItem = { time: string; emoji: string; text: string };

/** หาตัวเลือกที่ตอบไว้ของคำถาม */
export function picked(qid: string, answers: Answers): Option[] {
  const q = QUESTIONS.find((x) => x.id === qid);
  const vals = answers[qid] ?? [];
  return (q?.options ?? []).filter((o) => vals.includes(o.value));
}

/** ข้อความคำตอบของคำถาม (รวมแบบพิมพ์เอง) */
export function answerText(q: Question, answers: Answers): string {
  if (q.kind === "text") return (answers[q.id]?.[0] ?? "").trim();
  return picked(q.id, answers)
    .map((o) => `${o.emoji} ${o.label}`)
    .join(", ");
}

/** สร้างไทม์ไลน์คืนนั้นจากคำตอบ */
export function buildTimeline(answers: Answers): TimelineItem[] {
  const one = (qid: string) => picked(qid, answers)[0];
  const place = one("dinner_place");
  const styles = picked("food_style", answers).map((o) => o.label).join(" / ");
  const hunger = one("hunger");
  const flower = one("flower");
  const cake = one("cake");
  const after = one("after");
  const countdown = one("countdown");
  const morning = one("morning");

  const pickup = ["รอรับนัทหน้าที่ทำงาน"];
  if (flower && flower.value !== "none") pickup.push(`พร้อมดอก${flower.label.replace("ช่อรวม แล้วแต่อิฐ", "ไม้ช่อรวม")}`);
  if (flower?.value === "none") pickup.push("พร้อมขนมถุงใหญ่");
  if (hunger?.value === "snack") pickup.push("มีขนมรองท้องในรถ");

  const items: TimelineItem[] = [{ time: "19:00", emoji: "🚗", text: pickup.join(" ") }];

  if (place) {
    const where = place.value === "condo" ? "กลับคอนโด กินด้วยกันที่บ้าน" : `ไป${place.label}`;
    items.push({ time: "19:45", emoji: "🍽️", text: styles ? `${where} · ${styles}` : where });
  }
  if (cake) {
    items.push({
      time: "21:30",
      emoji: "🎂",
      text:
        cake.value === "none"
          ? "ขนมวันเกิดแทนเค้ก + เปิดของขวัญ"
          : `เป่า${cake.label.includes("เค้ก") ? cake.label : `เค้ก${cake.label}`} + เปิดของขวัญ`,
    });
  }
  if (after) items.push({ time: "22:15", emoji: after.emoji, text: after.label });
  if (countdown) items.push({ time: "00:00", emoji: "🎆", text: `เคาท์ดาวน์ ${countdown.label}` });
  if (morning) items.push({ time: "1 ม.ค.", emoji: morning.emoji, text: morning.label });
  return items;
}
