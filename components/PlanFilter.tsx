"use client";

export type PlanTab = "recommended" | "subway" | "bus";

const TABS: { id: PlanTab; label: string }[] = [
  { id: "recommended", label: "추천" },
  { id: "subway", label: "지하철 우선" },
  { id: "bus", label: "버스 우선" },
];

interface Props {
  value: PlanTab;
  onChange: (tab: PlanTab) => void;
  /** 해당 종류의 경로가 없으면 칸을 비활성으로 둔다. */
  unavailable?: Partial<Record<PlanTab, boolean>>;
  /** 지금 탭에서 넘겨 볼 수 있는 안의 개수와 보고 있는 안. 안이 둘 이상일 때만 아래에 인디게이터가 뜬다. */
  count: number;
  page: number;
}

/** 출발 안내 맨 위의 세그먼티드 컨트롤: 추천(하나) / 지하철 우선 / 버스 우선(각각 여러 안). 아래 가운데에는 안을 넘기는 인디게이터. */
export default function PlanFilter({ value, onChange, unavailable = {}, count, page }: Props) {
  const index = TABS.findIndex((t) => t.id === value);
  return (
    <div className="flex flex-col items-center gap-3 px-5 pb-4">
      <div className="relative grid w-full grid-cols-3 rounded-pill bg-muted p-1" role="tablist" aria-label="경로 종류">
        {/* 선택된 칸을 따라 미끄러지는 흰 알약 */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-pill bg-surface transition-transform duration-(--motion-duration-base) ease-(--motion-ease) motion-reduce:transition-none"
          style={{ transform: `translateX(${index * 100}%)` }}
        />
        {TABS.map((t) => {
          const on = t.id === value;
          const off = Boolean(unavailable[t.id]);
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              disabled={off}
              onClick={() => onChange(t.id)}
              className={`relative h-10 whitespace-nowrap rounded-pill text-label font-medium [-webkit-text-stroke:0.3px] transition-colors duration-(--motion-duration-fast) disabled:pointer-events-none disabled:opacity-40 ${
                on ? "text-on-surface" : "text-placeholder"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {value !== "recommended" && count > 1 && (
        <div className="flex items-center justify-center gap-1" role="presentation" aria-label={`${count}개 중 ${page + 1}번째 안`}>
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={`block rounded-pill transition-all ${i === page ? "h-2 w-5 bg-primary" : "size-2 bg-surface"}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
