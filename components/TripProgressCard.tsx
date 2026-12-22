"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon, FlagIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/time";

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
  /** 지금 시각(하루 0시 기준 분). 스토리처럼 시각을 고정해서 볼 때만 쓰고, 없으면 실제 시각을 따라간다. */
  nowMin?: number;
}

const minutesNow = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
};

/** 걷는 사람. 팔과 다리가 번갈아 흔들린다. 움직임 줄이기 설정에서는 멈춘다. */
function Walker({ className }: { className?: string }) {
  const limb = (x1: number, y1: number, x2: number, y2: number, pivot: string, alt: boolean) => (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      className={alt ? "walk-limb walk-limb-alt" : "walk-limb"}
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
export default function TripProgressCard({ origin, destination, leaveAt, arriveAt, onDetail, onMissed, missing, missedError, nowMin }: Props) {
  // 서버와 첫 화면이 같도록, 실제 시각은 화면이 뜬 뒤에 읽는다.
  const [clock, setClock] = useState<number | null>(null);
  useEffect(() => {
    if (nowMin !== undefined) return;
    const tick = () => setClock(minutesNow());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [nowMin]);
  const now = nowMin ?? clock;
  const span = Math.max(1, arriveAt - leaveAt);
  const progress = now === null ? 0 : Math.min(1, Math.max(0, (now - leaveAt) / span));
  const pct = `${progress * 100}%`;

  return (
    <div className="space-y-3">
      <section className="glass-strong rounded-nav p-5" aria-label="이동 중인 경로">
        <div className="flex items-center gap-2">
          {/* 초록 점이 퍼지는 모션으로 지금 진행 중임을 알린다. */}
          <span className="relative flex size-3" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-pill bg-success opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-3 rounded-pill bg-success" />
          </span>
          <span className="text-label font-semibold">이동중</span>
        </div>

        {/* 가장 크게 읽혀야 하는 것: 도착 시각. 이미 출발했으므로 출발 시각보다 도착 시각이 제목이다. */}
        <p className="mt-4 text-time font-medium">
          <span className="font-bold tabular-nums text-brand">{fmt(arriveAt)}</span>
          <span className="ml-1 text-subheading font-medium text-on-surface">에 도착해요</span>
        </p>

        {/* 진행 선: 지나온 길은 실선, 남은 길은 점선. 걷는 사람이 지금 위치에 있다. */}
        <div className="mt-5" role="progressbar" aria-label="이동 진행" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <div className="flex items-end gap-2">
            <span aria-hidden="true" className="mb-px block size-5 shrink-0 rounded-pill border-2 border-brand bg-surface" />
            <div className="relative mb-2.5 h-12 flex-1">
              <div className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-indicator-dot" />
              <div
                className="absolute bottom-0 left-0 h-[3px] rounded-pill bg-brand transition-[width] duration-(--motion-duration-base) ease-(--motion-ease) motion-reduce:transition-none"
                style={{ width: pct }}
              />
              <div
                className="absolute bottom-[3px] -translate-x-1/2 transition-[left] duration-(--motion-duration-base) ease-(--motion-ease) motion-reduce:transition-none"
                style={{ left: pct }}
              >
                <Walker className="size-10 text-on-surface" />
              </div>
            </div>
            <FlagIcon aria-hidden="true" className="mb-px size-5 shrink-0 text-on-surface" strokeWidth={1.8} />
          </div>
          <div className="mt-1 flex justify-between text-caption text-muted-foreground">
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

        <Button size="lg" className="mt-5 w-full" onClick={onDetail}>
          출발 안내 상세
        </Button>
      </section>

      {/* 계획대로 못 갔을 때: 카드로 한 번 더 묶어 안내하고, 오른쪽 화살표 버튼으로 다시 찾는다. */}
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
    </div>
  );
}
