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
};

export default community;
