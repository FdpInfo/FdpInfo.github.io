import type { Messages } from "@/messages";

const zavz: Messages["zavz"] = {
  title: "游戏开着，也能加载模组。",
  lead:
    "ZAVZ 把 FDP Client 或 Julia 加载到正在运行的 Minecraft 1.8.9 中。不用动 mods 文件夹，也不用在启动器里新建配置。",
  download: "下载 ZAVZ",
  works: "免费开源 · 仅支持 Windows",
  video: "ZAVZ 找到 Lunar Client，加载 FDP Client Inject 并完成",
  featuresTitle: "从 .jar 到游戏",
  features: [
    {
      title: "选择要加载的模组",
      text: "选好 FDP Client Inject 或 Julia 的 .jar。ZAVZ 会识别它是哪一个，并记住你的选择。",
    },
    {
      title: "自动找到游戏",
      text:
        "自动检测会查找 Lunar Client、Badlion Client、CheatBreaker、CMCLIENT、Forge 和官方 Minecraft 1.8.9。已经打开的会显示在列表中，由你选择。",
    },
    {
      title: "也可以等游戏启动",
      text: "打开监视功能，想玩的时候再启动 Lunar Client，游戏一运行就会加载 FDP Client。",
    },
    {
      title: "设置一次就好",
      text: "选择进程和 Julia 的注入方式，直播时隐藏昵称，还可以让程序完成后自动关闭。",
    },
  ],
  downloads: "选择下载方式",
  installer: {
    title: "安装版",
    text: "推荐。和普通 Windows 程序一样安装。",
    button: "下载安装版",
    copy: "复制安装版的 SHA-256",
  },
  portable: {
    title: "便携版",
    text: "单个 .exe，无需安装，打开就能用。",
    button: "下载便携版",
    copy: "复制便携版的 SHA-256",
  },
  beta: {
    title: "最新测试版",
    text: "由最新代码自动生成，早于下一个正式版本，可能有 bug。.zip 内含安装版和便携版 .exe。",
    button: "下载最新测试版",
    changes: "自 {version} 以来的变化",
    copy: "复制测试版的 SHA-256",
  },
  install: {
    title: "使用方法",
    fdp: "搭配 FDP Client",
    fdpSteps: [
      "下载 FDP Client 的 Inject 版。",
      "打开 Lunar Client 1.8.9，等待主菜单出现。",
      "在 ZAVZ 中点击 JAR，选择 FDP Client Inject 的 .jar，然后点击 Save selection。",
      "依次点击 Inject 和 Inject into running Lunar，选择游戏后点击 Inject。",
      "按右 Ctrl 键打开菜单。",
    ],
    julia: "搭配 Julia",
    juliaSteps: [
      "下载 Julia 的 .jar。",
      "打开 Lunar Client 1.8.9。",
      "在 ZAVZ 中点击 JAR，选中 Julia，选择它的 .jar，然后点击 Save selection。",
      "依次点击 Start 和 Detect，选择游戏后点击 Inject。",
      "进入世界后按右 Ctrl 键，或输入 /zywl，即可打开菜单。",
    ],
    getFdp: "下载 FDP Client",
    getJulia: "下载 Julia",
  },
  demo: {
    lead: "这个窗口的操作和真正的程序一样，可以随意点击：这里不会下载、安装或注入任何东西。",
    label: "可以点击的 ZAVZ 窗口",
    restart: "重新开始",
    progress: "第 {step} 步，共 {total} 步",
    key: "右 Ctrl",
    menu: "游戏中打开的 Julia 菜单",
    open: "打开",
    name: "名称",
    size: "大小",
    cancel: "取消",
    jar: "点击 JAR，选择要让 ZAVZ 加载的内容。",
    first: "请先选择 .jar：点击 JAR。",
    folder: "点击 {name} 上打开的文件夹图标。",
    file: "选择你下载的 .jar：{file}。",
    forge: "这个文件要放进 Forge 的 mods 文件夹。再点一次文件夹图标，选择名称里带“inject”的 .jar。",
    save: "ZAVZ 识别出了文件。点击 Save selection。",
    launch: "Lunar Client 已经打开。点击 {button}。",
    mode: "点击 {button}。",
    scan: "ZAVZ 正在查找游戏。",
    list: "ZAVZ 找到了游戏。点击 Inject。",
    waitFdp: "在真正的程序里，这一步最长可能需要五分钟。",
    waitJulia: "在真正的程序里，这一步最长可能需要 30 秒。",
    done: "完成。点击 Close，回到游戏。",
  },
  help: {
    title: "遇到问题？",
    items: [
      {
        question: "杀毒软件拦截了 ZAVZ",
        answer:
          "恶意软件会使用类似的技术，所以注入器经常被误报。ZAVZ 的[源代码](zavz)是公开的，本页也列出了每个文件的 SHA-256，你可以[核对自己下载的是不是原版](/zavz/#check)。",
      },
      {
        question: "列表里没有游戏",
        answer:
          "要打开 Minecraft 1.8.9 本身，而不只是启动器。等主菜单出现后刷新列表。在这个版本中，FDP Client Inject 只能加载到 Lunar Client。",
      },
      {
        question: "想换成另一个模组",
        answer: "先关闭 Minecraft 再重新打开，然后加载另一个项目。ZAVZ 不会在同一个游戏里加载两次。",
      },
      {
        question: "我用的是 macOS 或 Linux",
        answer:
          "ZAVZ 需要 Windows。其他系统请使用 [FDP Client 的 Forge 版](/download/#forge)，或[把 Julia 的 .jar 放入 mods 文件夹](/julia/#install)。",
      },
      {
        question: "会被封号吗？",
        answer: "要看你加载的是什么。大多数公共服务器禁止使用 FDP Client 这类作弊客户端，可能会封禁你的账号。",
      },
    ],
    bug: "报告 Bug",
    community: "去 Discord 提问",
    source: "源代码",
    official: "官方页面",
  },
  legal: "ZAVZ 不是 Minecraft 官方产品，与 Mojang、Microsoft 以及它所检测的各个客户端均无关联。",
};

export default zavz;
