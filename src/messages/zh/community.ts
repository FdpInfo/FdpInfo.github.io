import type { Messages } from "@/messages";

const community: Messages["community"] = {
  title: "社区",
  lead: "求助、分享配置、报告 Bug 或提交代码。FDP Client 就是在这里做出来的。",
  discord: {
    title: "Discord",
    text: "安装帮助、配置、每个新构建的消息，还有能一起玩的人。",
    button: "加入 Discord",
  },
  github: {
    title: "GitHub",
    text: "完整的源代码、全部发行版和未解决的问题列表。",
    button: "打开仓库",
    stars: "Star",
    forks: "Fork",
    commits: "提交",
    downloads: "下载",
  },
  bug: {
    title: "发现 Bug 了？",
    text: "写清楚你用的是哪个构建、当时在哪个服务器，以及正常应该是什么效果。有截图更好。",
    button: "在 GitHub 上报告",
    issues: "查看已知问题与修复",
  },
  team: {
    title: "开发团队",
    text: "有 {count} 人为 FDP Client 写过代码。负责维护的是这几位。",
    owner: "所有者",
    developer: "开发者",
    all: "所有贡献者",
  },
  players: {
    title: "玩家怎么说",
    quotes: [
      "fdp is honestly one of if not the best client out right now, it has amazing bypasses, frequent updates and great visuals. if you have not used the client yet you are making a big mistake.",
      "Best bypasses, this is definitely the BEST client open source, also the visuals are AMAZING, it even has an extremely fast speed (WITH A LONGJUMP).",
      "my favorite client, very frequent updates and great support team. very friendly community and overall great bypasses and blatant cheating",
    ],
  },
  support: {
    title: "想帮忙？",
    text: "FDP Client 是免费的。写代码、做翻译、报告 Bug，就是最好的回报。",
    code: "如何参与贡献",
    donate: "关于捐赠",
  },
};

export default community;
