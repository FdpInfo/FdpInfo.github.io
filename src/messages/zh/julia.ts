import type { Messages } from "@/messages";

const julia: Messages["julia"] = {
  title: "让你的 Minecraft 焕然一新。",
  lead: "动态天空、3D 武器、拖尾和专属 HUD。只改变你自己的画面，服务器无需安装模组。",
  download: "下载 Julia",
  works: "电脑版 · 支持 Forge，或 Windows 上的 Lunar Client",
  demo: "在 Minecraft 1.8.9 世界中，Julia 的天空、手持武器和菜单不断变化",
  downloads: "选择下载版本",
  release: {
    title: "最新发行版",
    text: "推荐使用。同一个 .jar 适用于 Forge 和 Lunar Client。",
    copy: "复制发行版的 SHA-256",
    github: "在 GitHub 上查看",
  },
  build: {
    title: "最新构建",
    text: "由最新代码自动生成，在正式发行之前即可下载。",
    button: "下载最新构建",
    all: "查看所有构建",
    same: "与发行版为同一文件",
    copy: "复制最新构建的 SHA-256",
  },
  changeTitle: "可以改变什么",
  changeText: "每个模块相互独立，只开启你喜欢的即可。",
  features: [
    {
      title: "天空",
      text: "35 种动态天空，从液态大理石到代码雨，也可以使用你自己的图片。",
    },
    {
      title: "武器",
      text: "36 种武器，光滑模型或 3D 像素风格，支持检视动作和双持，还可以导入你自己的模型。",
    },
    {
      title: "饰品",
      text:
        "31 种翅膀、15 种眼镜、14 种光环和 13 种披风，只有你自己看得到。新功能：已加入最新构建，将随下一个发行版推出。",
    },
    {
      title: "移动",
      text: "24 种身后拖尾，以及 24 种落地或跳跃时的特效。",
    },
    {
      title: "箭与珍珠",
      text:
        "20 种拖尾也能跟随你射出或投掷的物品：箭、末影珍珠、雪球、鸡蛋、药水和鱼钩。新功能：已加入最新构建。",
    },
    {
      title: "方块轮廓",
      text:
        "24 种样式，用于你瞄准的方块，从霓虹到流淌的蜂蜜，还会显示离破坏还差多少。新功能：已加入最新构建。",
    },
    {
      title: "音乐",
      text:
        "灵动岛显示 Spotify 正在播放的歌曲，带有封面和随声音跳动的音条。无需登录：它读取 Windows 的媒体控制。新功能：已加入最新构建。",
    },
    {
      title: "HUD",
      text: "准星、快捷栏、计分板、玩家列表、聊天和名牌，还有显示 FPS、延迟和时间的灵动岛。",
    },
    {
      title: "菜单",
      text: "选择卡片，用滑块调整，大部分改动都能实时预览。可以保存预设，也可以把预设以代码形式发给朋友。菜单为英文。",
    },
  ],
  changeMore: "此外还有命中与击杀特效、物品发光、粒子、动态模糊，以及你周围的风、雪或萤火虫。",
  install: {
    title: "安装方法",
    text: "同一个 .jar 适用于两种方式，但一次只能使用一种。",
    forge: "使用 Forge",
    forgeSteps: [
      "安装 Java 8 和 Forge 1.8.9。在 Minecraft 启动器中选择 Forge，启动一次游戏后关闭。",
      "将 Julia 的 .jar 放入 %appdata%\\.minecraft 中的 mods 文件夹。如果是更新，请先删除旧的 Julia .jar。",
      "再次启动 Forge 并进入世界，按右 Shift 键（如果还安装了 FDP Client，则按右 Ctrl 键），或输入 /zywl。",
    ],
    zavz: "在 Lunar Client 上使用 ZAVZ",
    zavzSteps: [
      "下载 ZAVZ 并运行安装程序（仅支持 Windows）。",
      "打开 Lunar Client 1.8.9。",
      "在 ZAVZ 中点击 JAR，选择 Julia，再选择已下载的 Julia .jar 并点击 Save selection。",
      "依次点击 Start 和 Detect，选择游戏后点击 Inject。",
      "进入世界后，按右 Ctrl 键，或输入 /zywl，打开菜单。",
    ],
    note: "首次安装后只有 WaterMark 处于开启状态。在菜单中打开某个模块，并用其开关启用。",
    java: "下载 Java 8",
    forgeLink: "下载 Forge 1.8.9",
    zavzLink: "下载 ZAVZ",
    guide: "GitHub 上的完整指南（英文）",
  },
  help: {
    title: "遇到问题？",
    items: [
      {
        question: "菜单打不开",
        answer:
          "请先进入世界。Forge 使用右 Shift 键；在 Lunar Client 上，或同时安装了 FDP Client 时，使用右 Ctrl 键。你也可以随时输入 /zywl，并在“选项 > 控制”中更改按键。",
      },
      {
        question: "更新后没有变化",
        answer:
          "替换 .jar 前请先关闭游戏，因为正在运行的游戏会继续使用旧文件。在 Lunar Client 上，还需要在 ZAVZ 中打开 JAR，选择新文件并点击 Save selection。",
      },
      {
        question: "Julia 被加载了两次",
        answer: "使用 mods 文件夹或 ZAVZ，不要同时使用。",
      },
      {
        question: "某个特效没有显示",
        answer: "检查该模块顶部的开关。开启 OptiFine 光影时，部分特效可能不会显示。",
      },
      {
        question: "ZAVZ 报错",
        answer: "复制完整的错误信息，并记下 Lunar Client、ZAVZ 和 Julia 的版本，然后[报告 ZAVZ 的 Bug](zavzBug) 时一并附上。",
      },
    ],
    bug: "报告 Bug",
    community: "去 Discord 提问",
    source: "源代码",
    official: "官方页面",
  },
};

export default julia;
