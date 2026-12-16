import type { TimelineItem } from "@/app/surprise-config";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative ml-3 border-l border-white/20">
      {items.map((item) => (
        <li key={item.time + item.text} className="relative pb-4 pl-6 last:pb-0">
          <span className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#2a1240] text-sm ring-2 ring-white/20">
            {item.emoji}
          </span>
          <span className="block font-display text-sm tabular-nums text-amber-200">{item.time}</span>
          <span className="block text-sm text-white/90">{item.text}</span>
        </li>
      ))}
    </ol>
  );
}
