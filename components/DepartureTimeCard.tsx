import { ArrowRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Props {
  /** 출발 쪽에 적을 글자. 보통 "08:30" 같은 시각이고, 지금 출발하는 안은 "지금". */
  depart: string;
  arrive: string;
  /** 약속에 늦을 때 늦는 분. 있으면 카드 아래에 태그로 알린다. */
  lateMin?: number;
  /** 카드 맨 위 컬러 헤더에 적을 글자. 예: "추천보다 5분 일찍 나가야 해요". 없으면 헤더를 그리지 않는다. */
  header?: string;
}

/** 출발 안내의 시각 카드: 출발 → 도착을 가운데 정렬로 놓는다. 약속에 늦으면 아래에 accent 태그. */
export default function DepartureTimeCard({ depart, arrive, lateMin, header }: Props) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="glass-strong w-full rounded-nav p-1.5">
        {header && (
          <p className="rounded-input bg-accent-subtle px-4 py-2.5 text-center text-body font-medium text-brand">{header}</p>
        )}
        <div className="flex items-center justify-center gap-6 px-4 py-5 text-center">
          <div>
            <p className="text-caption text-muted-foreground">출발</p>
            <p className="mt-[5px] text-time font-bold text-brand">{depart}</p>
          </div>
          <ArrowRightIcon aria-hidden className="size-5 text-placeholder" strokeWidth={1.5} />
          <div>
            <p className="text-caption text-muted-foreground">도착</p>
            <p className="mt-[5px] text-time font-bold text-on-surface">{arrive}</p>
          </div>
        </div>
      </div>
      {lateMin !== undefined && lateMin > 0 && <Badge variant="accent">{lateMin}분 늦어요</Badge>}
    </div>
  );
}
