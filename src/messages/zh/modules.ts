import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "模块",
  lead: "FDP Client 的全部 {count} 个模块，以及每个模块的作用。",
  search: "按名称或作用搜索",
  found: "找到 {count} 个，共 {total} 个",
  none: "没有与“{query}”匹配的模块。",
  clear: "清除搜索",
  categories: "分类",
  use: "使用 {name}",
  source: "这份列表来自客户端的源代码，对应提交 {commit}。",
  download: "下载 FDP Client",
};

export default modules;
