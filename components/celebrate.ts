import confetti from "canvas-confetti";

const COLORS = ["#fcd34d", "#f472b6", "#a78bfa", "#ffffff", "#fb7185"];

/** พลุกระดาษระเบิดจากกลางจอ */
export function burst() {
  confetti({ particleCount: 140, spread: 90, startVelocity: 45, origin: { y: 0.6 }, colors: COLORS });
}

/** พลุยิงจากสองข้างต่อเนื่องราว 2.5 วินาที */
export function fireworks() {
  const end = Date.now() + 2500;
  const frame = () => {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.8 }, colors: COLORS });
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.8 }, colors: COLORS });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
