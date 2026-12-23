import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import EmptyState from "./EmptyState"

const meta = {
  title: "App/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: { title: "안내 가능한 경로가 없어요" },
  decorators: [
    (Story) => (
      <div className="sky-wash w-[390px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

// 제목만
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("안내 가능한 경로가 없어요")).toBeVisible()
  },
}

// 다음에 할 일을 알려 주는 설명을 곁들인다
export const WithDescription: Story = {
  args: { description: "다른 탭에서 경로를 확인해 보세요" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("다른 탭에서 경로를 확인해 보세요")).toBeVisible()
  },
}
