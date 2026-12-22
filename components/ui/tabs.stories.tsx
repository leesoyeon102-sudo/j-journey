import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import { expect } from "storybook/test"

import { Tabs, TabsList, TabsTrigger } from "./tabs"

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="sky-wash w-[390px] px-5 py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

const items = (
  <TabsList aria-label="경로 종류">
    <TabsTrigger value="a">추천</TabsTrigger>
    <TabsTrigger value="b">지하철 우선</TabsTrigger>
    <TabsTrigger value="c">버스 우선</TabsTrigger>
  </TabsList>
)

// ── 상태 ──
export const Default: Story = {
  render: () => <Tabs value="a">{items}</Tabs>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tab", { name: "추천" })).toHaveAttribute("aria-selected", "true")
  },
}

export const SecondSelected: Story = {
  render: () => <Tabs value="b">{items}</Tabs>,
}

export const Disabled: Story = {
  render: () => (
    <Tabs value="a">
      <TabsList aria-label="경로 종류">
        <TabsTrigger value="a">추천</TabsTrigger>
        <TabsTrigger value="b">지하철 우선</TabsTrigger>
        <TabsTrigger value="c" disabled>
          버스 우선
        </TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tab", { name: "버스 우선" })).toBeDisabled()
  },
}

// 눌러서 탭을 바꾸면 흰 알약이 미끄러진다
export const Interactive: Story = {
  render: () => {
    const [v, setV] = useState("a")
    return (
      <Tabs value={v} onValueChange={setV}>
        {items}
      </Tabs>
    )
  },
  play: async ({ canvas }) => {
    await canvas.getByRole("tab", { name: "버스 우선" }).click()
    await expect(canvas.getByRole("tab", { name: "버스 우선" })).toHaveAttribute("aria-selected", "true")
  },
}
