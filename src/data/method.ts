export interface MethodStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
}

export const methodSteps: MethodStep[] = [
  {
    step: 1,
    title: "账号定位",
    subtitle: "为不同人群建立不同内容入口",
    description:
      "不是先想写什么，而是先想服务谁。每个IP账号对应一个人群、一个需求、一个内容方向。定位不清，内容再好也是噪音。",
  },
  {
    step: 2,
    title: "选题提炼",
    subtitle: "从经历、行业痛点、爆款库中找到传播切口",
    description:
      "选题决定80%的传播力。从个人经历、客户案例、行业观察、已验证爆款中提炼选题，而不是凭感觉写。",
  },
  {
    step: 3,
    title: "内容改写",
    subtitle: "同一主题适配公众号、小红书、视频号、小绿书",
    description:
      "一篇核心内容，根据平台特性重新适配——公众号做深度信任、小红书做图文种草、视频号做传播、小绿书做补充。不是复制粘贴，是一鱼多吃。",
  },
  {
    step: 4,
    title: "视觉包装",
    subtitle: "用图文、标题、尾巴、话题增强传播与转化",
    description:
      "内容好不好，50%在包装。标题决定点击，排版决定阅读，尾巴决定转化。每篇内容都要有完整的传播链路设计。",
  },
  {
    step: 5,
    title: "持续发布",
    subtitle: "重点账号双更，普通账号单更，持续存稿",
    description:
      "内容是复利游戏。重点账号一日双更，普通账号单更，持续存稿和定时发布。不是有灵感才写，而是有节奏地输出。",
  },
  {
    step: 6,
    title: "数据复盘",
    subtitle: "记录爆款、浏览、转发、评论与引流情况",
    description:
      "每篇内容都是一次实验。记录数据、标记爆款、分析传播规律，让下一篇内容比这篇更有效。没有复盘的内容，只是消耗。",
  },
];
