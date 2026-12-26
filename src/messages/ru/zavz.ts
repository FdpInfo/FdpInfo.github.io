import type { Messages } from "@/messages";

const zavz: Messages["zavz"] = {
  title: "Загрузите мод, не закрывая игру.",
  lead:
    "ZAVZ загружает FDP Client или Julia в уже запущенный Minecraft 1.8.9. Без папки mods и лишних профилей в лаунчере.",
  download: "Скачать ZAVZ",
  works: "Бесплатно, с открытым кодом · Только для Windows",
  demo: "ZAVZ находит Lunar Client, загружает FDP Client Inject и завершает работу",
  featuresTitle: "Из .jar прямо в игру",
  features: [
    {
      title: "Выберите, что загрузить",
      text:
        "Укажите .jar FDP Client Inject или Julia. ZAVZ проверит, что это за файл, и запомнит его.",
    },
    {
      title: "Он сам найдёт игру",
      text:
        "Автопоиск проверяет Lunar Client, Badlion Client, CheatBreaker, CMCLIENT, Forge и официальный Minecraft 1.8.9. Нужный клиент можно выбрать и вручную.",
    },
    {
      title: "Или дождётся её",
      text:
        "Включите ожидание и откройте Lunar Client, когда захотите: FDP Client загрузится, как только игра запустится.",
    },
    {
      title: "Настройте один раз",
      text:
        "Выберите процесс и способ инъекции для Julia, скройте ник на стриме и разрешите программе закрываться самой.",
    },
  ],
  downloads: "Выберите файл",
  installer: {
    title: "Установщик",
    text: "Рекомендуем. Устанавливает ZAVZ как обычную программу Windows.",
    button: "Скачать установщик",
    copy: "Копировать SHA-256 установщика",
  },
  portable: {
    title: "Портативная версия",
    text: "Один .exe, который открывается без установки.",
    button: "Скачать без установки",
    copy: "Копировать SHA-256 портативной версии",
  },
  release: "Описание версии на GitHub",
  install: {
    title: "Как пользоваться",
    fdp: "С FDP Client",
    fdpSteps: [
      "Скачайте сборку Inject FDP Client.",
      "Откройте Lunar Client 1.8.9 и дождитесь главного меню.",
      "В ZAVZ нажмите JAR, выберите .jar FDP Client Inject и нажмите Save selection.",
      "Нажмите Inject, затем Inject into running Lunar, выберите игру и нажмите Inject.",
      "Нажмите правый Ctrl, чтобы открыть меню.",
    ],
    julia: "С Julia",
    juliaSteps: [
      "Скачайте .jar Julia.",
      "Откройте Lunar Client 1.8.9.",
      "В ZAVZ нажмите JAR, выберите Julia, укажите её .jar и нажмите Save selection.",
      "Нажмите Start, затем Detect, выберите игру и нажмите Inject.",
      "Зайдите в мир и нажмите правый Ctrl или введите /zywl, чтобы открыть меню.",
    ],
    getFdp: "Скачать FDP Client",
    getJulia: "Скачать Julia",
  },
  help: {
    title: "Если что-то пошло не так",
    items: [
      {
        question: "Антивирус блокирует ZAVZ",
        answer:
          "Инжекторы часто попадают под подозрение, потому что похожие приёмы используют вредоносные программы. Исходный код открыт, а SHA-256 каждого файла указан на этой странице: сверьте его со своим.",
      },
      {
        question: "Игры нет в списке",
        answer:
          "Откройте сам Minecraft 1.8.9, а не только лаунчер, дождитесь главного меню и обновите список. В этой версии FDP Client Inject загружается только в Lunar Client.",
      },
      {
        question: "Хочу загрузить другой мод",
        answer:
          "Закройте Minecraft и откройте его снова, прежде чем загружать другой проект. Дважды в одну и ту же игру ZAVZ не загружает.",
      },
      {
        question: "У меня macOS или Linux",
        answer:
          "Для ZAVZ нужна Windows. На других системах используйте сборку FDP Client для Forge или положите .jar Julia в папку mods.",
      },
      {
        question: "Могут ли меня забанить?",
        answer:
          "Зависит от того, что вы загружаете. Большинство публичных серверов запрещает чит-клиенты вроде FDP Client и может забанить аккаунт.",
      },
    ],
    bug: "Сообщить об ошибке",
    community: "Спросить у сообщества FDP",
    source: "Исходный код",
    official: "Официальная страница",
  },
  legal:
    "ZAVZ не является официальным продуктом Minecraft и не связан с Mojang, Microsoft и клиентами, которые он находит.",
};

export default zavz;
