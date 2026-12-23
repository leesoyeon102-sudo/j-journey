interface Props {
  title: string;
  description?: string;
}

/** 보여 줄 내용이 없을 때 가운데에 놓는 안내. 예: 출발 안내에서 해당 종류의 경로가 없는 탭. */
export default function EmptyState({ title, description }: Props) {
  return (
    <div role="status" className="flex min-h-[calc(100dvh-14rem)] flex-col items-center justify-center gap-1 px-5 pb-10 text-center">
      <p className="text-body-md font-medium">{title}</p>
      {description && <p className="text-body text-muted-foreground">{description}</p>}
    </div>
  );
}
