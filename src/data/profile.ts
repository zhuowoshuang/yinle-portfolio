export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  title: string;
  desc: string;
}

export interface Profile {
  name: string;
  tagline: string;
  bio: string;
  now: string;
  experience: string;
  signature: string;
  wechat: string;
  stats: Stat[];
  tags: string[];
  services: Service[];
}

export const profile: Profile = {
  name: "银了",
  tagline: "用内容把一个人变成一套增长系统",
  bio: "我叫银了，内容操盘出身。大学时靠一台电脑和两箱书，用写作走完了大半个中国。那时候我就知道，表达不只是说话，是一种活法。",
  now: "如今定居深广，运营8个IP账号，覆盖四端同步分发。我专注陪跑那些想用内容改变生意结构的人——擅长把「不会写」变成「能成交」。",
  experience: "从一个人写稿，到陪跑一群人做内容。从城中村码字，到一人公司运营。先靠内容活下来，再靠内容换机会，再靠内容沉淀出业务。",
  signature: "擅长把「不会写」变成「能成交」",
  wechat: "hjy18673378376",
  stats: [
    { value: "7+", label: "年内容营销" },
    { value: "12+", label: "年写作经历" },
    { value: "8", label: "个IP账号" },
    { value: "4", label: "端同步分发" },
  ],
  tags: ["内容操盘", "个人IP", "商业表达", "私域获客", "多平台分发"],
  services: [
    { title: "个人IP定位", desc: "帮你找到内容方向与目标人群" },
    { title: "内容策略咨询", desc: "从选题到分发的完整内容规划" },
    { title: "账号内容共建", desc: "陪你从0到1搭建内容体系" },
    { title: "私域获客路径设计", desc: "从内容到私域的转化链路" },
    { title: "AI内容提效", desc: "用AI工具提升内容生产效率" },
  ],
};
