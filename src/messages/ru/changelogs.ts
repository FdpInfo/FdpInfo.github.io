import type { Messages } from "@/messages";

const changelogs: Messages["changelogs"] = {
  title: "Изменения",
  lead: "Изменений: {changes}, версий: {versions}. Новые сверху.",
  leadOf: "Все изменения {name}, от новых версий к старым.",
  products: "Проект",
  search: "Поиск по изменениям",
  filter: "Показать",
  types: {
    all: "Всё",
    added: "Добавлено",
    fixed: "Исправлено",
    changed: "Изменено",
    removed: "Удалено",
  },
  versions: "Версии",
  count: "Изменений: {count}",
  demo: "{name} в действии",
  found: "Найдено: {count}",
  none: "По запросу «{query}» ничего не найдено.",
  issues: {
    title: "Известные и исправленные ошибки",
    text: "Отслеживаем с версии {version}. Многие уже исправлены в версиях на этой странице. Нашли что-то ещё? Напишите на GitHub.",
    report: "Сообщить об ошибке",
  },
  releases: "Релизы на GitHub",
  download: "Скачать эту версию",
  github: "Открыть на GitHub",
  original: "Записи публикуются на английском, как их пишет команда.",
};

export default changelogs;
