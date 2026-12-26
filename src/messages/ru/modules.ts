import type { Messages } from "@/messages";

const modules: Messages["modules"] = {
  title: "Модули",
  lead: "Здесь все модули FDP Client с описанием, всего их {count}. Откройте любой, чтобы увидеть его настройки: в сумме их {options}.",
  search: "Поиск модулей и настроек",
  options: "Настройки: {count}",
  found: "Найдено: {count} из {total}",
  none: "По запросу «{query}» модулей нет.",
  clear: "Очистить поиск",
  categories: "Категории",
  use: "Запустить {name}",
  source: "Список взят из исходного кода клиента, коммит {commit}.",
  download: "Скачать FDP Client",
};

export default modules;
