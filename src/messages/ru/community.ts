import type { Messages } from "@/messages";

const community: Messages["community"] = {
  title: "Сообщество",
  lead: "Попросите помощи, поделитесь конфигом, сообщите об ошибке или пришлите код. Здесь и создаётся FDP Client.",
  discord: {
    title: "Discord",
    text: "Помощь с установкой, конфиги, новости о каждой сборке и люди, с которыми можно поиграть.",
    button: "Зайти в Discord",
  },
  github: {
    title: "GitHub",
    text: "Весь исходный код, все релизы и список открытых проблем.",
    button: "Открыть репозиторий",
    stars: "звёзды",
    forks: "форки",
    commits: "коммиты",
    downloads: "скачивания",
  },
  bug: {
    title: "Нашли баг?",
    text: "Напишите, какая у вас сборка, на каком сервере вы играли и что должно было произойти. Скриншоты пригодятся.",
    button: "Сообщить на GitHub",
    issues: "Известные и исправленные ошибки",
  },
  team: {
    title: "Кто делает клиент",
    text: "Всего авторов кода: {count}. А вот те, кто ведёт проект.",
    owner: "Владелец",
    developer: "Разработчик",
    all: "Все, кто внёс вклад",
  },
  players: {
    title: "Что говорят игроки",
    quotes: [
      "fdp is honestly one of if not the best client out right now, it has amazing bypasses, frequent updates and great visuals. if you have not used the client yet you are making a big mistake.",
      "Best bypasses, this is definitely the BEST client open source, also the visuals are AMAZING, it even has an extremely fast speed (WITH A LONGJUMP).",
      "my favorite client, very frequent updates and great support team. very friendly community and overall great bypasses and blatant cheating",
    ],
  },
  support: {
    title: "Хотите помочь?",
    text: "FDP Client бесплатный. Лучший способ отблагодарить — код, переводы и сообщения об ошибках.",
    code: "Как внести вклад",
    donate: "О донатах",
  },
};

export default community;
