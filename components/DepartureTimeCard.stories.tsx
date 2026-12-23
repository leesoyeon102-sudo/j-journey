import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import DepartureTimeCard from "./DepartureTimeCard"

const meta = {
  title: "App/DepartureTimeCard",
  component: DepartureTimeCard,
  tags: ["autodocs"],
  args: { depart: "08:30", arrive: "09:12" },
  decorators: [
    (Story) => (
      <div className="sky-wash w-[390px] px-5 py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DepartureTimeCard>

export default meta
type Story = StoryObj<typeof meta>

// 기본: 출발 → 도착
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("08:30")).toBeVisible()
    await expect(canvas.getByText("09:12")).toBeVisible()
    await expect(canvas.queryByText(/늦어요/)).toBeNull()
  },
}

// 지금 출발하는 안
export const DepartNow: Story = {
  args: { depart: "14:20" },
}

// 약속에 늦으면 카드 맨 위 헤더 자리에 빨간 헤더
export const Late: Story = {
  args: { depart: "14:20", lateMin: 7 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("7분 늦어요")).toBeVisible()
  },
}

// 추천이 아닌 안: 카드 맨 위에 컬러 헤더
export const WithHeader: Story = {
  args: { header: "추천보다 5분 일찍 나가야 해요" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("추천보다 5분 일찍 나가야 해요")).toBeVisible()
  },
}
