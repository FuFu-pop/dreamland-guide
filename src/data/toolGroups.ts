
import type { ToolGroup } from "../types";

export const toolGroups: ToolGroup[] = [
  {
    id: "gacha",
    title: "抽卡與資源",
    description: "計算抽卡資源及查詢卡池資訊",
    tools: [
      {
        id: "gacha-calculator",
        title: "抽卡資源計算",
        description: "計算目前資源與抽卡所需數量",
        icon: "gacha-calculator.svg",
      },
      {
        id: "pool-search",
        title: "混池範圍查詢",
        description: "查詢角色混池與卡池範圍",
        icon: "pool-search.svg",
      },
      {
        id: "seventy-converter",
        title: "挑戰券換算",
        description: "換算挑戰券與相關資源",
        icon: "challenge-ticket-converter.svg",
      },
    ],
  },
  {
    id: "lookup",
    title: "效果資料查詢",
    description: "查找遊戲內技能效果及對應角色",
    tools: [
      {
        id: "function-search",
        title: "功能查找",
        description: "查找擁有目標效果的角色",
        icon: "function-search.svg",
      },
    ],
  },
];
