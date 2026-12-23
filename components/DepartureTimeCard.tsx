import { ArrowRightIcon } from "lucide-react";

interface Props {
  /** 출발 쪽에 적을 글자. "08:30" 같은 시각. */
  depart: string;
  arrive: string;
  /** 약속에 늦을 때 늦는 분. 있으면 카드 맨 위 헤더 자리에 빨간 헤더("N분 늦어요")로 알린다. 다른 header보다 우선한다. */
  lateMin?: number;
  /** 카드 맨 위 컬러 헤더에 적을 글자. 예: "추천보다 5분 일찍 나가야 해요". 없으면 헤더를 그리지 않는다. */
  header?: string;
}

/** 출발 안내의 시각 카드: 출발 → 도착을 가운데 정렬로 놓는다. 약속에 늦으면 맨 위 헤더가 빨강(danger-subtle)으로 바뀐다. */
export default function DepartureTimeCard({ depart, arrive, lateMin, header }: Props) {
  const late = lateMin !== undefined && lateMin > 0;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="glass-strong w-full rounded-nav p-1.5">
        {late ? (
          <p className="rounded-input bg-danger-subtle px-4 py-2.5 text-center text-caption text-on-danger">{lateMin}분 늦어요</p>
        ) : (
          header && <p className="rounded-input bg-accent-subtle px-4 py-2.5 text-center text-caption text-brand">{header}</p>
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
    </div>
  );
}
