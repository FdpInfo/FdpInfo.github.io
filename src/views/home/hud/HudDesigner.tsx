"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { Sky } from "@/components/Sky";
import { asset } from "@/lib/asset";
import { useT } from "@/lib/i18n/client";
import styles from "./HudDesigner.module.css";

export function HudDesigner() {
  const text = useT("hud");
  const box = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [Editor, setEditor] = useState<ComponentType | null>(null);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        import("./Editor")
          .then((file) => {
            observer.disconnect();
            setEditor(() => file.default);
          })
          .catch(() => {});
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hud" className={`section ${styles.hud}`}>
      <div className="wrap">
        <div className={styles.top}>
          <h2 className="title">{text.title}</h2>
          <p className="lead">
            <span className="if-mouse">{text.lead}</span>
            <span className="if-touch">{text.leadTouch}</span>
          </p>
        </div>
        <div ref={box} className={styles.box}>
          <div className={styles.designer} data-waiting={Editor ? undefined : ""}>
            <div className={styles.world}>
              <img ref={image} src={asset("/media/scenes/void.webp")} width={1600} height={684} alt="" loading="lazy" />
              {Editor ? <Sky media={image} /> : null}
            </div>
            {Editor ? <Editor /> : null}
          </div>
        </div>
        <ul className={styles.tips}>
          {text.tips.map(({ key, text }) => (
            <li key={key}>
              <span className="key">{key}</span> {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
