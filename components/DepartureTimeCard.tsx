import { ArrowRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Props {
  /** 출발 쪽에 적을 글자. 보통 "08:30" 같은 시각이고, 지금 출발하는 안은 "지금". */
  depart: string;
  arrive: string;
  /** 약속에 늦을 때 늦는 분. 있으면 카드 아래에 태그로 알린다. */
  lateMin?: number;
}

/** 출발 안내의 시각 카드: 출발 → 도착을 가운데 정렬로 놓는다. 약속에 늦으면 아래에 accent 태그. */
export default function DepartureTimeCard({ depart, arrive, lateMin }: Props) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="glass-strong flex w-full items-center justify-center gap-6 rounded-nav px-4 py-5 text-center">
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
      {lateMin !== undefined && lateMin > 0 && <Badge variant="accent">{lateMin}분 늦어요</Badge>}
    </div>
  );
}
