export type DistributionIcon =
  | "pen"
  | "file-text"
  | "image"
  | "video"
  | "book"
  | "message-circle"
  | "bar-chart"
  | "refresh-cw";

export interface DistributionStep {
  stage: string;
  description: string;
  icon: DistributionIcon;
}

export const distributionFlow: DistributionStep[] = [
  {
    stage: "一篇核心内容",
    description: "银了撰写长文，提炼观点、案例、方法论",
    icon: "pen",
  },
  {
    stage: "公众号长文",
    description: "专业排版，黄色高亮，公众号名片，原创声明",
    icon: "file-text",
  },
  {
    stage: "小红书图文",
    description: "图文模板，关联群聊，蓝色话题标签",
    icon: "image",
  },
  {
    stage: "视频号图文",
    description: "一日双更，尾巴文案，背景音乐，定时发布",
    icon: "video",
  },
  {
    stage: "小绿书",
    description: "公众号端发布，图文+个人介绍海报",
    icon: "book",
  },
  {
    stage: "评论区/私信/加V",
    description: "钩子话术，资料领取，引导加微信",
    icon: "message-circle",
  },
  {
    stage: "数据复盘",
    description: "记录爆款、浏览、转发、评论、引流数据",
    icon: "bar-chart",
  },
  {
    stage: "新选题迭代",
    description: "从数据中找到新选题，开始下一轮内容循环",
    icon: "refresh-cw",
  },
];
