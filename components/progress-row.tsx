import type { IconType } from "react-icons";

export function parseProgress(value?: string) {
  const [d, t] = (value ?? "0/0").split("/").map(Number);
  const done = Number.isFinite(d) ? d : 0;
  const total = Number.isFinite(t) ? t : 0;
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  return { done, total, pct };
}

interface ProgressRowProps {
  icon: IconType;
  title: string;
  description: string;
  value?: string;
}

export function ProgressRow({
  icon: Icon,
  title,
  description,
  value,
}: ProgressRowProps) {
  const { done, total, pct } = parseProgress(value);

  return (
    <li className="py-6 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00B4F0]/30 text-[#00B4F0]">
            <Icon className="text-sm" />
          </span>
          <div>
            <h3 className="font-space-grotesk text-lg font-semibold tracking-tight text-white">
              {title}
            </h3>
            <p className="mt-1 font-manrope text-sm text-[#8BA3B5]">
              {description}
            </p>
          </div>
        </div>

        <p className="shrink-0 text-right font-space-grotesk text-3xl font-semibold tracking-tight text-white tabular-nums">
          {String(done).padStart(2, "0")}
          <span className="text-[#8BA3B5]/60">
            /{String(total).padStart(2, "0")}
          </span>
        </p>
      </div>

      <div
        className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]"
        role="progressbar"
        aria-label={`${title} progress`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
      >
        <div
          className="h-full rounded-full bg-[#00B4F0] transition-[width] duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  );
}