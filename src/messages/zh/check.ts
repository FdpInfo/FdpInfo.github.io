import type { Messages } from "@/messages";

const check: Messages["check"] = {
  title: "核对你的文件",
  lead: "把任何 FDP Client、Julia 或 ZAVZ 的文件拖到这里，就能看出它是哪个版本。文件只在你的电脑上读取，不会上传。",
  slot: "选择要核对的文件",
  idle: {
    name: "空格子",
    text: "把文件拖到本页任意位置，或点击格子选择文件。",
    touch: "点一下格子选择文件。",
  },
  reading: {
    name: "正在读取 {name}",
    text: "正在计算 SHA-256。",
  },
  release: {
    name: "{product} {version}",
    text: "{date} 发布于 GitHub。逐字节一致，是同一个文件。",
  },
  build: {
    name: "{product} 最新构建",
    text: "{date} 由 GitHub Actions 构建。逐字节一致，是同一个文件。",
  },
  unknown: {
    name: "未知文件",
    text: "它与目前发布的 {count} 个文件都不一致。请删除它，并从本站重新下载。",
  },
  zip: "如果这个 .jar 是从 .zip 里解压出来的，请改为拖入 .zip。",
  offline: {
    name: "没能核对完",
    text: "部分版本列表没有加载出来。这是 {name} 的 SHA-256：请稍后再试，或自行比对。",
  },
  big: {
    name: "文件太大",
    text: "我们的文件都不超过 {size}。",
  },
  broken: {
    name: "无法读取 {name}",
    text: "请一次只拖入一个文件，不要拖文件夹。",
  },
  open: "在 GitHub 上查看",
};

export default check;
