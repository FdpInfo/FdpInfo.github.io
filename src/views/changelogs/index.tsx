import files from "@/data/files.json";
import { anchor } from "@/lib/anchors";
import { getChangelog, getIssues, type Version } from "@/lib/changelog";
import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadMessages } from "@/lib/i18n/load";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { Changelog, type Sources } from "./Changelog";

function sourcesOf(product: ProductKey, versions: Version[]): Sources {
  const { releases, tabs } = PRODUCTS[product];
  const tags = new Map(
    files.filter((file) => file.product === product).map(({ version }) => [anchor(version), version])
  );
  const names = versions.map(({ name }) => anchor(name));
  const newest = product === "fdp" ? names[0] : names.find((name) => tags.has(name));
  const download = tabs.find(({ key }) => key === "download")!;
  return Object.fromEntries(
    names.flatMap((name): [string, Sources[string]][] => {
      if (name === newest) return [[name, { href: `${download.path}${download.hash ?? ""}`, own: true }]];
      const tag = tags.get(name);
      return tag ? [[name, { href: `${releases}/tag/${tag}`, own: false }]] : [];
    })
  );
}

function viewOf(product: ProductKey) {
  return async function View({ locale }: { locale: Locale }) {
    const messages = await loadMessages(locale, ["changelogs"]);
    const versions = getChangelog(product);
    return (
      <PageMessages messages={messages}>
        <Changelog
          product={product}
          versions={versions}
          sources={sourcesOf(product, versions)}
          issues={product === "fdp" ? getIssues() : undefined}
        />
      </PageMessages>
    );
  };
}

export const ChangelogsView = viewOf("fdp");
export const JuliaChangelogView = viewOf("julia");
export const ZavzChangelogView = viewOf("zavz");
