export interface IpAccount {
  name: string;
  positioning: string;
  audience: string;
  platforms: string[];
  themes: string[];
  highlights: string[];
  isPrimary: boolean;
}

export const ipAccounts: IpAccount[] = [
  {
    name: "银了的商业IP日记",
    positioning: "主账号，展示个人态度与自媒体理解，逐步升级到品牌思维",
    audience: "内容创业者、服务型个体、IP操盘手",
    platforms: ["小红书", "视频号", "公众号", "小绿书"],
    themes: ["商业IP打造", "一人公司", "内容变现", "强势表达", "AI与内容"],
    highlights: [
      "在深圳做个人IP，一定要学会强势表达",
      "26岁，月入3w，在深圳开一人公司",
      "能搞定高端客户的人，都有点渣男气质",
    ],
    isPrimary: true,
  },
  {
    name: "销冠银了",
    positioning: "销售认知与成交能力，用内容重新定义销售",
    audience: "销售、销冠、业务负责人、To B从业者",
    platforms: ["小红书", "视频号", "公众号", "小绿书"],
    themes: ["销售技巧", "客户跟进", "成交逻辑", "销售心理学", "逼单方法"],
    highlights: [
      "销售终局是离职",
      "销售是有效拜访",
      "做销售你以为的跟进其实是在骚扰",
      "大单基本上是聊出来的",
    ],
    isPrimary: true,
  },
  {
    name: "银了AIP",
    positioning: "商业IP打造方法论与成功案例",
    audience: "想用AI提升内容效率的人、IP创业者",
    platforms: ["小红书", "视频号", "公众号", "小绿书"],
    themes: ["AI+IP打造", "商业IP方法论", "内容效率", "IP案例拆解"],
    highlights: [
      "AI能帮你提速，却代替不了深度",
      "工具只能放大能力，不能替你长出判断",
    ],
    isPrimary: true,
  },
  {
    name: "深飘女孩银了",
    positioning: "深漂成长、女性成长、真实生活记录",
    audience: "城市奋斗者、深漂群体、年轻职场女性",
    platforms: ["小红书", "视频号", "公众号", "小绿书"],
    themes: ["深漂生活", "个人成长", "搞钱思维", "独立女性", "情绪健康"],
    highlights: [
      "安静专注，是钱买的特权，也是刚需",
      "真正能赚到钱的人都是先把自己活成了系统",
    ],
    isPrimary: true,
  },
  {
    name: "慧银了",
    positioning: "女性成长、强者思维、产业IP落地思考",
    audience: "关注自我成长的女性、女性创业者",
    platforms: ["视频号", "公众号", "小绿书"],
    themes: ["女性成长", "强者思维", "认知升级", "借力赚钱", "产业IP"],
    highlights: [
      "赚大钱，你得有人带，有人帮",
      "赚钱，就是一个字：借",
      "你越是这样，越容易结交贵人",
    ],
    isPrimary: false,
  },
  {
    name: "银了高信任IP打造",
    positioning: "公众号+视频号+私域协同打法，高信任IP体系",
    audience: "创始人IP、To B服务者、知识博主、年营收2000W企业主",
    platforms: ["视频号", "公众号", "小红书", "小绿书"],
    themes: ["高信任IP", "多平台协同", "内容获客", "私域转化", "年销千万"],
    highlights: [
      "公众号+视频号+私域：年销千万的协同打法",
      "当你觉得内容没用时，问题往往不在内容",
    ],
    isPrimary: true,
  },
  {
    name: "银了GEO",
    positioning: "GEO生成式引擎优化，AI时代内容获客新赛道",
    audience: "想做GEO创业的个体、企业老板、OPC一人公司",
    platforms: ["视频号", "小绿书"],
    themes: ["GEO创业", "AI搜索优化", "一人公司商业模式", "内容获客"],
    highlights: [
      "OPC一人公司做GEO创业：真实启动成本测算",
      "GEO：未来三年最容易赚100万的新赛道",
    ],
    isPrimary: false,
  },
];
