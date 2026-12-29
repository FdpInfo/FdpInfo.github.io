import { Support } from "@/components/Support";
import { getChangelog } from "@/lib/changelog";
import { PageMessages } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { loadDescriptions } from "@/lib/i18n/descriptions";
import { loadMessages } from "@/lib/i18n/load";
import { clientJsonLd } from "@/lib/seo";
import { getStats } from "@/lib/stats";
import { Capes } from "./Capes";
import { Changes, type Teaser } from "./Changes";
import { Duo } from "./Duo";
import { Hero } from "./Hero";
import { HERO_MODULES } from "./heroPanels";
import { HudDesigner } from "./hud/HudDesigner";
import { Install } from "./Install";
import { Modules } from "./Modules";
import { Questions } from "./Questions";
import { Servers } from "./Servers";
import { Showcase } from "./Showcase";
import { Statement } from "./Statement";
import { Themes } from "./Themes";
import styles from "./Home.module.css";
import { ScrollReveal } from "./ScrollReveal";

const TEASER_GROUPS = 7;

function getTeaser(): Teaser {
  const versions = getChangelog();
  const [latest] = versions;
  return {
    version: latest.name,
    count: latest.count,
    total: versions.reduce((sum, { count }) => sum + count, 0),
    groups: latest.groups
      .filter(({ title }) => title)
      .sort((a, b) => b.items.length - a.items.length)
      .slice(0, TEASER_GROUPS)
      .map(({ title, items }) => ({
        title: title!,
        count: items.length,
        first: (items.find(({ type }) => type === "added") ?? items[0]).text,
      })),
  };
}

export async function HomeView({ locale }: { locale: Locale }) {
  const [{ home, hud }, { meta }, descriptions, stats] = await Promise.all([
    loadMessages(locale, ["home", "hud"]),
    loadMessages(locale, ["meta"]),
    loadDescriptions(locale),
    getStats(),
  ]);
  const about = Object.fromEntries(
    HERO_MODULES.map((name) => [name, descriptions[name]])
  );
  return (
    <PageMessages messages={{ home, hud }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(clientJsonLd(meta.home.description)),
        }}
      />
      <ScrollReveal className={styles.home}>
      <Hero about={about} stars={stats.stars} />
      <Servers />
      <Statement stats={stats} />
      <Duo />
      <Install />
      <Themes />
      <HudDesigner />
      <Modules />
      <Capes />
      <Showcase />
      <Changes teaser={getTeaser()} />
      <Support product="fdp" stars={stats.stars} />
      <Questions />
      </ScrollReveal>
    </PageMessages>
  );
}
