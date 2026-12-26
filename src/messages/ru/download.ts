import type { Messages } from "@/messages";

const download: Messages["download"] = {
  title: "Скачать",
  lead: "Две сборки одного клиента. GitHub Actions собирает их прямо из исходного кода. Выберите ту, что вам подходит.",
  forge: {
    title: "Forge",
    text: "Для Minecraft Forge 1.8.9 на Windows, macOS и Linux.",
    button: "Скачать для Forge",
    copy: "Копировать SHA-256 сборки для Forge",
  },
  inject: {
    title: "Inject",
    text: "Для Lunar Client 1.8.9 или Forge 1.8.9, когда игра уже открыта. Только для Windows, нужен ZAVZ.",
    button: "Скачать для ZAVZ",
    soon: "Скоро",
    zavz: "Скачать ZAVZ",
    copy: "Копировать SHA-256 сборки Inject",
  },
  steps: "Как установить",
  release: "Все релизы на GitHub",
  downloads: "Скачиваний на GitHub: {count}.",
  install: {
    title: "Как установить",
    forge: "Через Forge",
    forgeSteps: [
      "Установите Java 8 и Forge 1.8.9. В лаунчере Minecraft выберите Forge, один раз запустите игру и закройте её.",
      "Распакуйте скачанный архив и поместите .jar FDP Client в папку mods внутри %appdata%\\.minecraft.",
      "При обновлении сначала удалите старый .jar FDP Client.",
      "Снова запустите Forge и нажмите правый Shift, чтобы открыть меню.",
    ],
    inject: "Через ZAVZ, в Lunar Client или Forge",
    injectSteps: [
      "Установите ZAVZ. Нужна Windows.",
      "Откройте Lunar Client 1.8.9 или Forge 1.8.9 и дождитесь главного меню.",
      "В ZAVZ нажмите JAR, выберите .jar FDP Client Inject и нажмите Save selection.",
      "Нажмите Start, затем Detect, выберите игру и нажмите Inject.",
      "Нажмите правый Ctrl, чтобы открыть меню.",
    ],
    java: "Скачать Java 8",
    forgeLink: "Скачать Forge 1.8.9",
    zavz: "Скачать ZAVZ",
    guide: "Полное руководство по Lunar Client (на английском)",
  },
  check: {
    title: "Проверьте файл",
    text: "У каждой сборки здесь указан SHA-256. Выполните одну из этих команд для скачанного файла: результат должен совпасть.",
    windows: "Windows",
    unix: "macOS и Linux",
    copy: "Копировать команду",
  },
  about: {
    title: "Что такое FDP Client?",
    text: "FDP Client — это бесплатный чит-клиент с открытым исходным кодом для Minecraft 1.8.9. Он вырос из LiquidBounce, когда тот прекратил поддержку 1.8.9, и стал самостоятельным клиентом. Модулей в нём {modules}, тем {themes}, а меню можно перетаскивать по экрану. Весь исходный код лежит на GitHub под лицензией GPL-3.0.",
    ban: "Большинство публичных серверов запрещает чит-клиенты и может забанить ваш аккаунт. Используйте FDP Client там, где это разрешено, или на аккаунте, который не жалко потерять.",
    changes: "Что нового",
    source: "Посмотреть исходный код",
  },
  toast: {
    title: "Открываем официальную страницу",
    text: "lucas-lima.xyz через {seconds} сек.",
    stoppedTitle: "Вы остаётесь здесь",
    stoppedText: "Кнопки скачивания по-прежнему работают.",
    stop: "Остаться",
    go: "Перейти",
  },
};

export default download;
