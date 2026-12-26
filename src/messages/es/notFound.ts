import type { Messages } from "@/messages";

const notFound: Messages["notFound"] = {
  title: "Te caíste al vacío",
  lead: "No hay ninguna página en esta dirección. Puede que la hayan movido o que el enlace esté mal escrito.",
  home: "Reaparecer en el inicio",
  homeOf: "Reaparecer en {name}",
  search: "Buscar en el sitio",
  play: "O quédate a jugar. SnakeGame es uno de los {count} módulos.",
};

export default notFound;
