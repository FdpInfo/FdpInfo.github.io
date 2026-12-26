import type { Messages } from "@/messages";

const changelogs: Messages["changelogs"] = {
  title: "更新日志",
  lead: "{versions} 个版本，共 {changes} 项改动，最新的在最前面。",
  leadOf: "{name} 的全部更新，最新版本在前。",
  products: "项目",
  search: "搜索更新日志",
  filter: "筛选",
  types: {
    all: "全部",
    added: "新增",
    fixed: "修复",
    changed: "变更",
    removed: "移除",
  },
  versions: "版本",
  count: "{count} 项改动",
  demo: "{name} 演示",
  found: "找到 {count} 项",
  none: "没有与“{query}”匹配的内容。",
  issues: {
    title: "已知问题与近期修复",
    text: "从 {version} 开始记录，其中很多已在本页列出的版本中修复。发现了其他问题？请到 GitHub 上报告。",
    report: "报告 Bug",
  },
  releases: "GitHub 发行版",
  download: "下载这个版本",
  github: "在 GitHub 上查看",
  original: "条目均为英文，是团队撰写的原文。",
};

export default changelogs;
