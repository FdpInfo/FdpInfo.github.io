import type { Messages } from "@/messages";

const zavz: Messages["zavz"] = {
  title: "Загрузите мод, не закрывая игру.",
  lead:
    "ZAVZ загружает FDP Client или Julia в уже запущенный Minecraft 1.8.9. Без папки mods и лишних профилей в лаунчере.",
  download: "Скачать ZAVZ",
  works: "Бесплатно, с открытым кодом · Только для Windows",
  video: "ZAVZ находит Lunar Client, загружает FDP Client Inject и завершает работу",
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
        "Автопоиск проверяет Lunar Client, Badlion Client, CheatBreaker, CMCLIENT, Forge и официальный Minecraft 1.8.9. Открытые появятся в списке. FDP Client Inject загружается в Lunar Client, а Julia в Lunar Client или Forge.",
    },
    {
      title: "Или дождётся её",
      text:
        "Включите ожидание и откройте Lunar Client, когда захотите: FDP Client загрузится, как только игра запустится.",
    },
    {
      title: "Настройте один раз",
      text:
        "Скройте ник на стриме и разрешите программе закрываться самой. ZAVZ запомнит обе настройки.",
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
  beta: {
    title: "Последняя бета",
    text: "Собирается автоматически из самого нового кода: выходит раньше следующей версии и может содержать ошибки. В .zip лежат установщик и портативный .exe.",
    button: "Скачать бету",
    changes: "Что изменилось после {version}",
    copy: "Копировать SHA-256 беты",
  },
  install: {
    title: "Как пользоваться",
    fdpSteps: [
      "Скачайте сборку FDP Client Inject.",
      "Откройте Lunar Client 1.8.9 и дождитесь главного меню.",
      "В ZAVZ нажмите JAR, выберите .jar FDP Client Inject и нажмите Save selection.",
      "Нажмите Inject, затем Inject into running Lunar, выберите игру и нажмите Inject.",
      "Нажмите правый Ctrl, чтобы открыть меню.",
    ],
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
  demo: {
    lead: "Это окно работает как настоящая программа. Нажимайте на что угодно: здесь ничего не скачивается, не устанавливается и не внедряется.",
    label: "Окно ZAVZ, в котором можно нажимать",
    restart: "Начать заново",
    progress: "Шаг {step} из {total}",
    key: "Правый Ctrl",
    menu: "Меню Julia, открытое в игре",
    open: "Открытие",
    name: "Имя",
    size: "Размер",
    cancel: "Отмена",
    jar: "Нажмите JAR и выберите, что загрузит ZAVZ.",
    first: "Сначала выберите .jar: нажмите JAR.",
    folder: "Нажмите на открытую папку в карточке {name}.",
    file: "Выберите скачанный .jar: {file}.",
    forge: "Этот файл кладут в папку mods для Forge. Нажмите на папку ещё раз и выберите .jar со словом «inject» в названии.",
    save: "ZAVZ узнал файл. Нажмите Save selection.",
    launch: "Lunar Client открыт. Нажмите {button}.",
    mode: "Нажмите {button}.",
    scan: "ZAVZ ищет игру.",
    list: "ZAVZ нашёл игру. Нажмите Inject.",
    waitFdp: "В настоящей программе это может занять до пяти минут.",
    waitJulia: "В настоящей программе это может занять до 30 секунд.",
    done: "Готово. Нажмите Close и вернитесь в игру.",
  },
  help: {
    title: "Решение проблем",
    items: [
      {
        question: "Антивирус блокирует ZAVZ",
        answer:
          "Инжекторы часто попадают под подозрение, потому что похожие приёмы используют вредоносные программы. [Исходный код](zavz) открыт, а SHA-256 каждого файла указан на этой странице: [сверьте его со своим](/zavz/#check).",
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
          "Для ZAVZ нужна Windows. На других системах используйте [сборку FDP Client для Forge](/download/#forge) или [положите .jar Julia](/julia/#install) в папку mods.",
      },
      {
        question: "Могут ли меня забанить?",
        answer:
          "Зависит от того, что вы загружаете. Большинство публичных серверов запрещает чит-клиенты вроде FDP Client и может забанить аккаунт.",
      },
    ],
    bug: "Сообщить об ошибке",
    community: "Спросить в Discord",
    source: "Исходный код",
    official: "Официальная страница",
  },
};

export default zavz;
