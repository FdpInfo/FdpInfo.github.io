import type { Messages } from "@/messages";
import type { Locale } from "./config";

export async function loadMessages<Name extends keyof Messages>(
  locale: Locale,
  names: readonly Name[]
): Promise<Pick<Messages, Name>> {
  const entries = await Promise.all(
    names.map(async (name) => {
      const file = await import(`@/messages/${locale}/${name}.ts`);
      return [name, file.default] as const;
    })
  );
  return Object.fromEntries(entries) as Pick<Messages, Name>;
}
