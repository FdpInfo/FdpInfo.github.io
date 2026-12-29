import type { Messages } from "@/messages";

const home: Messages["home"] = {
  hero: {
    lead: "免费开源的 Minecraft 1.8.9 作弊客户端。",
    download: "下载",
    gui: "这个菜单真的能用。开启一个模块，看看页面有什么变化。",
  },
  servers: "Minecraft 服务器",
  stats: {
    title: "FDP Client 数据统计",
    downloads: "下载次数",
    stars: "星标",
    commits: "提交次数",
    contributors: "贡献者",
  },
  numbers:
    "{downloads}\u00a0次下载，{stars}\u00a0个\u00a0Star，{people}\u00a0人贡献了 {commits}\u00a0次提交。全部公开。",
  install: {
    title: "两种安装方式",
    lead: "客户端一样，模块也一样，按你的习惯选一种就行。",
    forge: {
      title: "Forge",
      text: "只需在 mods 文件夹里放一个 .jar。",
      steps: [
        "安装 Java 8 和 Forge 1.8.9，启动一次游戏后关闭。",
        "把 .jar 放入 %appdata%\\.minecraft 中的 mods 文件夹。如果下载的是 .zip，请先解压。",
        "再次启动 Forge，按右 Shift 键。",
      ],
      button: "获取 Forge 版",
    },
    inject: {
      title: "Inject",
      text: "在游戏运行时加载到 Lunar Client 中。仅支持 Windows。",
      steps: [
        "打开 Lunar Client 1.8.9，等待主菜单出现。",
        "在 ZAVZ 中点击 JAR，选择 FDP Client Inject 的 .jar，然后点击 Save selection。",
        "依次点击 Inject 和 Inject into running Lunar，选择游戏，点击 Inject，然后按右 Ctrl 键。",
      ],
      button: "获取 Inject 版",
      zavz: "下载 ZAVZ",
    },
    guide: "完整指南",
  },
  themes: {
    title: "{count} 款主题",
    lead: "转盘上的每组配色都来自客户端。网站会自动轮换其中几组，直到你选定一组。",
    label: "客户端主题",
    current: "当前主题",
    random: "转动转盘",
  },
  modules: {
    title: "{count} 个模块",
    lead: "把鼠标移到名字上，可以看到它的作用。亮色的在这里也能用，点一下试试。",
    leadTouch: "点一下名字，就能看到它的作用。亮色的在这里也能用。",
    all: "查看完整列表",
  },
  capes: {
    title: "{count} 款披风",
    lead: "全都在 Cape Manager 里。拖动角色就能转动它。",
    label: "选择披风",
    turn: "转动披着 {name} 披风的角色",
    own: {
      title: "穿在自己的皮肤上看看",
      name: "你的 Minecraft 用户名",
      wear: "换上",
      loading: "正在查找 {name}…",
      missing: "没有找到 {name} 的皮肤。请检查用户名后重试。",
      worn: "已换上 {name} 的皮肤。",
      reset: "换回最初的皮肤",
      note: "皮肤来自 mc-heads.net。",
    },
  },
  video: {
    title: "一分钟空岛战争",
    lead: "FDP Client 游戏内实录。",
    play: "播放视频",
    label: "使用 FDP Client 玩空岛战争的视频",
    failed: "视频加载失败，请重试。",
    controls: "视频控制",
    pause: "暂停",
    resume: "播放",
    mute: "静音",
    sound: "打开声音",
    volume: "音量",
    full: "全屏",
    small: "退出全屏",
    position: "播放进度",
    time: "{at} / {length}",
  },
  changes: {
    title: "{version} 新内容",
    lead: "目前已有 {count} 项改动，自 B4 以来共 {total} 项。",
    count: "{count} 项改动",
    all: "查看更新日志",
    get: "下载这个版本",
  },
  julia: {
    title: "只图好看？",
    lead: "Julia 是同样用于 Minecraft 1.8.9 的视觉模组：动态天空、3D 武器、拖尾和专属 HUD。",
    button: "了解 Julia",
    label: "Julia 在 Minecraft 1.8.9 中改变天空和武器",
  },
  zavz: {
    title: "游戏已经打开了？",
    lead: "ZAVZ 把 FDP Client 或 Julia 加载到正在运行的 Minecraft 1.8.9 中。免费开源，仅支持 Windows。",
    button: "了解 ZAVZ",
    label: "ZAVZ 正在把 FDP Client Inject 加载到 Lunar Client",
  },
  questions: {
    title: "常见问题",
    items: [
      {
        question: "什么是 FDP Client？",
        answer:
          "一款免费开源的 Minecraft 1.8.9 作弊客户端。LiquidBounce 停止支持 1.8.9 时，FDP Client 在它的基础上诞生，现在作为独立项目继续开发，采用 GPL-3.0 许可证。",
      },
      {
        question: "支持哪些版本？",
        answer:
          "Minecraft 1.8.9。Forge 1.8.9 用 [Forge 版](/download/#forge)；Lunar Client 1.8.9 配合 [ZAVZ](/zavz/) 使用 [Inject 版](/download/#inject)。",
      },
      {
        question: "真的免费吗？",
        answer: "是的。没有付费版，完整的源代码就[在 GitHub 上](fdp)。",
      },
      {
        question: "用了会被封号吗？",
        answer:
          "会。大多数公共服务器都禁止作弊客户端，可能会封禁你的账号。请在允许的地方使用，或者换一个被封了也不心疼的账号。",
      },
      {
        question: "杀毒软件对 ZAVZ 报毒，正常吗？",
        answer:
          "注入器经常会被报毒，因为恶意软件也使用类似的技术。ZAVZ 和 FDP Client 的源代码都是公开的，这里的每个构建都附有 SHA-256，你可以用它[核对下载的文件](/download/#check)。",
      },
      {
        question: "在游戏里怎么打开菜单？",
        answer:
          "Forge 版按右 Shift 键，Inject 版按右 Ctrl 键。你可以在客户端里更改按键。",
      },
      {
        question: "客户端支持哪些语言？",
        answer:
          "界面支持英语、葡萄牙语（巴西和葡萄牙）、俄语、保加利亚语、简体中文和繁体中文。",
      },
    ],
    more: "还有别的问题？欢迎提问",
  },
};

export default home;
