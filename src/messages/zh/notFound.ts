import type { Messages } from "@/messages";

const notFound: Messages["notFound"] = {
  title: "你掉进了虚空",
  lead: "这个地址没有对应的页面。页面可能已经移走，也可能是链接写错了。",
  home: "回首页重生",
  homeOf: "回到 {name} 重生",
  search: "搜索本站",
  play: "或者留下来玩一局。SnakeGame 也是 {count} 个模块之一。",
};

export default notFound;
