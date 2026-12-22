"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/time";
import { burstConfetti } from "@/lib/celebrate";
import { isLate, tripPhase } from "./TripActionButton";

interface Props {
  origin: string;
  destination: string;
  /** 하루 0시 기준 분 */
  leaveAt: number;
  arriveAt: number;
  onDetail: () => void;
  /** 카드 아래 안내의 화살표 버튼(이전 "현재 위치에서 다시 찾기"): 지금 위치에서 지금 출발하는 경로를 다시 찾는다. */
  onMissed: () => void;
  /** 다시 찾는 중이면 버튼을 잠근다. */
  missing?: boolean;
  /** 다시 찾지 못했을 때 안내 카드 안에 보이는 이유 */
  missedError?: string | null;
  /** "출발할게요"를 누른 시각(ms). 도착 가능 시각이 되면 카드가 "도착하셨나요?"로 바뀐다. */
  departedAt?: number;
  /** "도착했어요!"를 누르면(컨페티 연출 뒤) 약속에 맞게 왔는지와 함께 부른다. */
  onArrive: (onTime: boolean) => void;
  /** 지금 시각(ms). 스토리처럼 시각을 고정해서 볼 때만 쓰고, 없으면 실제 시각을 따라간다. */
  nowMs?: number;
}

/** 걷는 사람. 팔과 다리가 번갈아 흔들린다. still이면(도착 가능) 서 있고, 움직임 줄이기 설정에서도 멈춘다. */
function Walker({ className, still }: { className?: string; still?: boolean }) {
  const limb = (x1: number, y1: number, x2: number, y2: number, pivot: string, alt: boolean) => (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      className={still ? undefined : alt ? "walk-limb walk-limb-alt" : "walk-limb"}
      style={{ transformOrigin: pivot }}
    />
  );
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="4.5" r="2.2" fill="currentColor" stroke="none" />
      <line x1="12" y1="7.5" x2="12" y2="14" />
      {limb(12, 8.5, 12, 14.5, "12px 8.5px", false)}
      {limb(12, 8.5, 12, 14.5, "12px 8.5px", true)}
      {limb(12, 14, 12, 22, "12px 14px", true)}
      {limb(12, 14, 12, 22, "12px 14px", false)}
    </svg>
  );
}

/** 홈 화면: 출발한 뒤 이동 중인 안내를 보여 주는 카드. 도착 시각이 제목이고, 걷는 사람이 출발→도착 선 위를 따라간다. */
export default function TripProgressCard({ origin, destination, leaveAt, arriveAt, onDetail, onMissed, missing, missedError, departedAt, onArrive, nowMs }: Props) {
  // 서버와 첫 화면이 같도록, 실제 시각은 화면이 뜬 뒤에 읽는다.
  const [clock, setClock] = useState<number | null>(null);
  useEffect(() => {
    if (nowMs !== undefined) return;
    const tick = () => setClock(Date.now());
    tick();
    const id = setInterval(tick, 5_000);
    return () => clearInterval(id);
  }, [nowMs]);
  const now = nowMs ?? clock;
  const nowMin = now === null ? null : new Date(now).getHours() * 60 + new Date(now).getMinutes() + new Date(now).getSeconds() / 60;
  const span = Math.max(1, arriveAt - leaveAt);
  // 출발 안내 하단 버튼과 같은 기준: 도착 예정 5분 전부터 도착을 누를 수 있다. 이때부터 카드는 "도착하셨나요?"가 된다.
  const arrivable = now !== null && tripPhase(departedAt, span, now, arriveAt) === "arrivable";
  const progress = arrivable ? 1 : nowMin === null ? 0 : Math.min(1, Math.max(0, (nowMin - leaveAt) / span));
  const pct = `${progress * 100}%`;
  const remainMin = arrivable || nowMin === null ? null : Math.max(0, Math.ceil(arriveAt - nowMin));

  // 도착했어요!를 누르면 버튼에서 컨페티가 터지고, 연출이 끝난 뒤에 onArrive를 부른다. (얼럿이 연출과 겹치지 않게)
  const arriveRef = useRef<HTMLButtonElement>(null);
  const finish = useRef<(() => void) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  useEffect(
    () => () => {
      // 연출 도중 화면을 떠나도 도착 기록은 남긴다.
      if (timer.current) clearTimeout(timer.current);
      finish.current?.();
    },
    [],
  );
  const arrive = () => {
    if (celebrating) return;
    const onTime = departedAt ? !isLate(departedAt, span, Date.now()) : true;
    const run = () => {
      finish.current = null;
      onArrive(onTime);
    };
    const wait = arriveRef.current ? burstConfetti(arriveRef.current) : 0;
    if (wait === 0) return run();
    setCelebrating(true);
    finish.current = run;
    timer.current = setTimeout(run, wait);
  };

  return (
    <div className="space-y-3">
      <section className="glass-strong rounded-nav p-5" aria-label="이동 중인 경로">
        {arrivable ? (
          <p className="text-label text-muted-foreground">도착할 시간이에요</p>
        ) : (
          <div className="flex items-center gap-2">
            {/* 초록 점이 퍼지는 모션으로 지금 진행 중임을 알린다. */}
            <span className="relative flex size-3" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-pill bg-success opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-3 rounded-pill bg-success" />
            </span>
            <span className="text-label font-semibold">이동중</span>
          </div>
        )}

        {arrivable ? (
          <p className="mt-4 text-heading font-medium">도착하셨나요?</p>
        ) : (
          // 가장 크게 읽혀야 하는 것: 도착 시각. 이미 출발했으므로 출발 시각보다 도착 시각이 제목이다.
          <p className="mt-4 text-time font-medium">
            <span className="font-bold tabular-nums text-brand">{fmt(arriveAt)}</span>
            <span className="ml-1 text-subheading font-medium text-on-surface">에 도착해요</span>
          </p>
        )}

        {/* 진행 막대: 두툼한 알약 트랙. 지나온 만큼 accent로 차고, 걷는 사람이 찬 부분의 끝에서 걷는다. 오른쪽 끝은 도착점. */}
        <div className="mt-5" role="progressbar" aria-label="이동 진행" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          {remainMin !== null && (
            <p className="mb-2 text-center text-caption text-brand">{remainMin > 0 ? `도착까지 ${remainMin}분` : "곧 도착해요"}</p>
          )}
          <div className="relative h-7 rounded-pill bg-accent-subtle">
            <div
              className="absolute inset-y-0 left-0 min-w-12 rounded-pill bg-brand transition-[width] duration-(--motion-duration-base) ease-(--motion-ease) motion-reduce:transition-none"
              style={{ width: pct }}
            >
              <span aria-hidden="true" className="absolute left-2 top-1/2 size-2 -translate-y-1/2 rounded-pill bg-on-primary" />
              <Walker
                className={`absolute top-1/2 size-6 -translate-y-1/2 text-on-primary ${arrivable ? "right-8" : "right-2.5"}`}
                still={arrivable}
              />
            </div>
            <span aria-hidden="true" className="absolute right-1.5 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-pill bg-brand">
              <span className="size-2 rounded-pill bg-on-primary" />
            </span>
          </div>
          <div className="mt-2 flex justify-between text-caption text-muted-foreground">
            <span>{fmt(leaveAt)} 출발</span>
            <span>{fmt(arriveAt)} 도착</span>
          </div>
        </div>

        {/* 장소는 보조 정보. 이름 줄이 길어져도 라벨과 첫 줄 글자 기준선이 맞도록 baseline으로 정렬한다. */}
        <dl className="mt-5 space-y-2 border-t border-border pt-4">
          <div className="flex items-baseline gap-3">
            <dt className="w-12 shrink-0 text-caption text-muted-foreground">출발지</dt>
            <dd className="min-w-0 text-body">{origin}</dd>
          </div>
          <div className="flex items-baseline gap-3">
            <dt className="w-12 shrink-0 text-caption text-muted-foreground">도착지</dt>
            <dd className="min-w-0 text-body">{destination}</dd>
          </div>
        </dl>

        {arrivable ? (
          // 도착 가능: 상세는 왼쪽에 짧게, 도착했어요!는 넓게
          <div className="mt-5 flex gap-2">
            <Button variant="secondary" size="lg" className="w-24 shrink-0" onClick={onDetail}>
              상세
            </Button>
            <Button ref={arriveRef} size="lg" className="flex-1" onClick={arrive} aria-disabled={celebrating || undefined}>
              {celebrating ? "도착 기록 완료" : "도착했어요!"}
            </Button>
          </div>
        ) : (
          <Button size="lg" className="mt-5 w-full" onClick={onDetail}>
            출발 안내 상세
          </Button>
        )}
      </section>

      {/* 계획대로 못 갔을 때: 카드로 한 번 더 묶어 안내하고, 오른쪽 화살표 버튼으로 다시 찾는다. */}
      {!arrivable && (
      <section className="glass-strong rounded-nav p-5" aria-label="경로 다시 찾기">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-body-md font-medium [-webkit-text-stroke:0.3px]">혹시 지하철이나 버스를 놓쳤나요?</p>
            <p className="mt-1 text-body text-muted-foreground">{missing ? "경로 찾는 중…" : "현재 위치에서 다시 검색해드릴게요"}</p>
          </div>
          <button
            type="button"
            aria-label="현재 위치에서 다시 찾기"
            disabled={missing}
            onClick={onMissed}
            className="flex size-10 shrink-0 items-center justify-center rounded-pill border border-divider bg-surface text-on-surface transition-colors duration-(--motion-duration-fast) active:scale-(--motion-press-scale) active:bg-muted disabled:text-inactive"
          >
            <ArrowRightIcon aria-hidden="true" className="size-5" strokeWidth={1.8} />
          </button>
        </div>
        {missedError && (
          <p role="alert" className="mt-3 text-caption text-on-danger">
            {missedError}
          </p>
        )}
      </section>
      )}
    </div>
  );
}
