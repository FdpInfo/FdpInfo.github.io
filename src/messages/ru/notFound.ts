import type { Messages } from "@/messages";

const notFound: Messages["notFound"] = {
  title: "Вы выпали из мира",
  lead: "По этому адресу страницы нет. Возможно, она переехала или в ссылке опечатка.",
  home: "Возродиться на главной",
  homeOf: "Возродиться на странице {name}",
  search: "Поиск по сайту",
  play: "Или останьтесь и поиграйте. SnakeGame тоже модуль, один из {count}.",
};

export default notFound;
