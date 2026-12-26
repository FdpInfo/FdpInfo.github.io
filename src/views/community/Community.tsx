"use client";

import { DiscordIcon, GitHubIcon } from "@/components/icons";
import { Scene } from "@/components/Scene";
import { Support } from "@/components/Support";
import { asset } from "@/lib/asset";
import { useLocale, useT } from "@/lib/i18n/client";
import { fill, number } from "@/lib/i18n/format";
import {
  CLIENT_CONTRIBUTORS,
  CLIENT_REPO,
  DISCORD,
} from "@/lib/links";
import type { Stats } from "@/lib/stats";
import styles from "./Community.module.css";

const TEAM = [
  { name: "Zywl", login: "opZywl", role: "owner" },
  { name: "Yuugiri (Liulihaocai)", login: "hax0r31337", role: "owner" },
  { name: "itsakc-me", login: "itsakc-me", role: "developer" },
  { name: "Co丶Dynamic", login: "contionability", role: "developer" },
] as const;

const PLAYERS = ["heisthacks", "imnotglitch", "n1cky"];

export function Community({ stats }: { stats: Stats }) {
  const text = useT("community");
  const { locale } = useLocale();
  const figures = ["stars", "forks", "commits", "downloads"] as const;

  return (
    <>
      <Scene name="champion" className={styles.top}>
        <h1 className="title">{text.title}</h1>
        <p className="lead">{text.lead}</p>
      </Scene>
      <section className={styles.places}>
        <div className="wrap">
          <div className={styles.doors}>
            <a className={styles.discord} href={DISCORD}>
              <DiscordIcon size={56} />
              <h2 className="title--mid">{text.discord.title}</h2>
              <p>{text.discord.text}</p>
              <span className="btn btn--plain">{text.discord.button}</span>
              <DiscordIcon size={300} />
            </a>
            <div className={styles.github}>
              <GitHubIcon size={56} />
              <h2 className="title--mid">{text.github.title}</h2>
              <p>{text.github.text}</p>
              <dl>
                {figures.map((name) => (
                  <div key={name}>
                    <dt>{text.github[name]}</dt>
                    <dd>{number(stats[name], locale)}</dd>
                  </div>
                ))}
              </dl>
              <a className="btn" href={CLIENT_REPO}>
                {text.github.button}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="section">
        <div className={`wrap ${styles.team}`}>
          <div>
            <h2 className="title">{text.team.title}</h2>
            <p className="lead">{fill(text.team.text, { count: stats.contributors })}</p>
            <p className={styles.all}>
              <a className="link" href={CLIENT_CONTRIBUTORS}>
                {text.team.all}
              </a>
            </p>
          </div>
          <ul role="list">
            {TEAM.map(({ name, login, role }) => (
              <li key={login}>
                <a href={`https://github.com/${login}`}>
                  <img src={asset(`/media/team/${login}.webp`)} width={96} height={96} alt="" loading="lazy" />
                  <strong>{name}</strong>
                  <span>{text.team[role]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="players" className="section section--joined">
        <div className="wrap">
          <h2 className="title title--mid">{text.players.title}</h2>
          <div className={styles.quotes}>
            {text.players.quotes.map((quote, index) => (
              <figure key={PLAYERS[index]}>
                <figcaption translate="no">{PLAYERS[index]}</figcaption>
                <blockquote>{quote}</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Support product="fdp" stars={stats.stars} />
    </>
  );
}
