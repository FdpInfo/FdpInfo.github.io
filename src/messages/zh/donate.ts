import type { Messages } from "@/messages";

const donate: Messages["donate"] = {
  title: "捐赠暂时关闭",
  lead: "FDP Client 是免费的，这里也没有东西可买。想回报项目的话，有更好的方式。",
  ways: [
    {
      title: "点个 Star",
      text: "只要点一下，就能帮助其他玩家发现它。",
      button: "打开 GitHub",
    },
    {
      title: "报告 Bug",
      text: "一份清楚的报告比钱更有价值。说明发生了什么，以及你用的是哪个构建。",
      button: "报告 Bug",
    },
    {
      title: "翻译或写代码",
      text: "客户端是开源的。挑一个你看不顺眼的地方，改好后提交 Pull Request。",
      button: "如何参与贡献",
    },
  ],
  contact: "想联系项目所有者？",
  contactLink: "所有信息都在 lucas-lima.xyz",
};

export default donate;
