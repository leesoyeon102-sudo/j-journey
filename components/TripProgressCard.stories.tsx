import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, fn } from "storybook/test"

import TripProgressCard from "./TripProgressCard"

/** 같은 날 h시 m분(ms). 스토리에서 시각을 고정하는 데 쓴다. */
const AT = (h: number, m: number) => new Date(2026, 0, 15, h, m).getTime()

const meta = {
  title: "App/TripProgressCard",
  component: TripProgressCard,
  tags: ["autodocs"],
  args: {
    origin: "서울역",
    destination: "강남역",
    leaveAt: 14 * 60 + 14,
    arriveAt: 14 * 60 + 51,
    onDetail: fn(),
    onMissed: fn(),
    onArrive: fn(),
    departedAt: AT(14, 14),
    nowMs: AT(14, 30),
  },
  decorators: [
    (Story) => (
      <div className="sky-wash w-[390px] p-5">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TripProgressCard>

export default meta
type Story = StoryObj<typeof meta>

// 이동 중: 도착 시각이 제목, 걷는 사람이 출발→도착 선 위를 따라간다
export const Moving: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("14:51")).toBeVisible()
    await expect(canvas.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "43")
  },
}

// 막 출발했을 때: 사람이 출발 쪽 끝에 있다
export const JustDeparted: Story = { args: { nowMs: AT(14, 14) } }

// 거의 도착: 사람이 도착 쪽 끝에 가깝다
export const AlmostArrived: Story = { args: { nowMs: AT(14, 44) } }

// 상세 버튼을 누르면 출발 안내 화면으로
export const OpenDetail: Story = {
  play: async ({ canvas, args }) => {
    await canvas.getByRole("button", { name: "출발 안내 상세" }).click()
    await expect(args.onDetail).toHaveBeenCalled()
  },
}

// 긴 장소 이름
export const LongNames: Story = {
  args: { origin: "서울특별시 중구 세종대로 110 서울특별시청 본관 앞", destination: "경기도 성남시 분당구 판교역로 235 에이치스퀘어" },
}

// 카드 아래 안내의 화살표 버튼을 누르면 지금 출발하는 경로를 다시 찾는다
export const Missed: Story = {
  play: async ({ canvas, args }) => {
    await canvas.getByRole("button", { name: "현재 위치에서 다시 찾기" }).click()
    await expect(args.onMissed).toHaveBeenCalled()
  },
}

// 다시 찾는 중: 버튼이 잠기고 안내가 "경로 찾는 중…"으로 바뀐다
export const MissedLoading: Story = { args: { missing: true } }

// 다시 찾지 못함: 이유가 안내 카드 안에 보인다
export const MissedError: Story = { args: { missedError: "현재 위치를 확인하지 못했어요. 위치 권한을 허용해 주세요." } }

// 도착 가능(도착 예정 5분 전부터): "도착하셨나요?", 사람은 멈춰 서 있고 상세·도착했어요! 버튼이 나란히
export const Arrivable: Story = {
  args: { nowMs: AT(14, 47) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("도착하셨나요?")).toBeVisible()
    await expect(canvas.getByRole("button", { name: "상세" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "도착했어요!" })).toBeVisible()
    await expect(canvas.queryByText("혹시 지하철이나 버스를 놓쳤나요?")).toBeNull()
  },
}
