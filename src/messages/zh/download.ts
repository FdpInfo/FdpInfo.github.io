import type { Messages } from "@/messages";

const download: Messages["download"] = {
  title: "下载",
  lead: "同一个客户端的两个版本，都由 GitHub Actions 直接从源代码构建。按你的玩法选一个就行。",
  forge: {
    title: "Forge",
    text: "适用于 Windows、macOS 和 Linux 上的 Minecraft Forge 1.8.9。",
    button: "下载 Forge 版",
    copy: "复制 Forge 版的 SHA-256",
  },
  inject: {
    title: "Inject",
    text: "用于已经打开的 Lunar Client 1.8.9 或 Forge 1.8.9。仅支持 Windows，需要 ZAVZ。",
    button: "下载 Inject 版",
    soon: "即将推出",
    zavz: "下载 ZAVZ",
    copy: "复制 Inject 版的 SHA-256",
  },
  steps: "安装方法",
  release: "查看 GitHub 上的全部发行版",
  downloads: "GitHub 上已累计下载 {count} 次。",
  install: {
    title: "安装方法",
    forge: "使用 Forge",
    forgeSteps: [
      "安装 Java 8 和 Forge 1.8.9。在 Minecraft 启动器中选择 Forge，启动一次游戏后关闭。",
      "解压下载的文件，把 FDP Client 的 .jar 放入 %appdata%\\.minecraft 中的 mods 文件夹。",
      "如果是更新，请先删除旧的 FDP Client .jar。",
      "再次启动 Forge，按右 Shift 键打开菜单。",
    ],
    inject: "在 Lunar Client 或 Forge 上使用 ZAVZ",
    injectSteps: [
      "安装 ZAVZ（仅支持 Windows）。",
      "打开 Lunar Client 1.8.9 或 Forge 1.8.9，等待主菜单出现。",
      "在 ZAVZ 中点击 JAR，选择 FDP Client Inject 的 .jar，然后点击 Save selection。",
      "依次点击 Start 和 Detect，选择游戏后点击 Inject。",
      "按右 Ctrl 键打开菜单。",
    ],
    java: "下载 Java 8",
    forgeLink: "下载 Forge 1.8.9",
    zavz: "下载 ZAVZ",
    guide: "Lunar Client 完整指南（英文）",
  },
  check: {
    title: "核对你的文件",
    text: "这里的每个构建都标有 SHA-256。对你下载的文件运行下面对应系统的命令，得到的结果必须与它一致。",
    windows: "Windows",
    unix: "macOS 和 Linux",
    copy: "复制命令",
  },
  about: {
    title: "什么是 FDP Client？",
    text: "FDP Client 是一款免费开源的 Minecraft 1.8.9 作弊客户端。LiquidBounce 停止支持 1.8.9 时，它在 LiquidBounce 的基础上诞生，后来发展成独立的客户端，拥有 {modules} 个模块、{themes} 款主题和可以随意拖动的菜单。完整的源代码以 GPL-3.0 许可证发布在 GitHub 上。",
    ban: "大多数公共服务器都禁止作弊客户端，可能会封禁你的账号。请在允许的地方使用，或者换一个被封了也不心疼的账号。",
    changes: "查看新内容",
    source: "查看源代码",
  },
  toast: {
    title: "正在打开官方页面",
    text: "{seconds} 秒后前往 lucas-lima.xyz",
    stoppedTitle: "已留在本页",
    stoppedText: "下载按钮照常可用。",
    stop: "留在本页",
    go: "立即前往",
  },
};

export default download;
