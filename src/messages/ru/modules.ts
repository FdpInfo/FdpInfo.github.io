import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "Модули",
  lead: "Здесь все модули FDP Client с описанием, всего их {count}.",
  search: "Поиск по названию или описанию",
  found: "Найдено: {count} из {total}",
  none: "По запросу «{query}» модулей нет.",
  clear: "Очистить поиск",
  categories: "Категории",
  live: "Работает на сайте",
  turnOn: "Включить {name}",
  turnOff: "Выключить {name}",
  use: "Запустить {name}",
  source: "Список взят из исходного кода клиента, коммит {commit}.",
  download: "Скачать FDP Client",
};

export default modules;
