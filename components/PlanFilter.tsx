"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

/** 출발 안내 맨 위의 탭(Tabs): 추천(하나) / 지하철 우선 / 버스 우선(각각 여러 안). 아래 가운데에는 안을 넘기는 인디게이터. */
export default function PlanFilter({ value, onChange, unavailable = {}, count, page }: Props) {
  const showDots = value !== "recommended" && count > 1;
  return (
    // 아래 여백: 인디게이터가 있으면 그 아래 12px, 없으면 탭 아래 16px
    <div className={`flex flex-col items-center gap-3 ${showDots ? "pb-3" : "pb-4"}`}>
      <Tabs value={value} onValueChange={(v) => onChange(v as PlanTab)} className="w-full">
        <TabsList aria-label="경로 종류">
          {TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id} disabled={Boolean(unavailable[t.id])}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {showDots && (
        <div className="flex items-center justify-center gap-1" role="presentation" aria-label={`${count}개 중 ${page + 1}번째 안`}>
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={`block rounded-pill transition-all ${i === page ? "h-[5px] w-5 bg-primary" : "size-[5px] bg-indicator-dot"}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
