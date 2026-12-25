"use client";

import Link from "next/link";
import { asset } from "@/lib/asset";
import { JuliaNavLink } from "@/components/JuliaNavLink";
import { SearchTrigger } from "@/components/SearchTrigger";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";
import styles from "./nav.module.css";

export function Header() {
  const { t } = useI18n();
  return (
    <header className="absoluto z-index-30 largura-100porcento">
      <div className="mx-auto largura-maxima-72rem padding-left-right-1rem media-padding-horizontal-1-5rem">
        <div
          className={`display-flex altura-4rem alinhar-itens-centro justificar-conteudo-espaco-entre media-altura-5-rem ${styles.bar}`}
        >
          <div className="margem-direita-1rem flex-encolher-0">
            <Link className="exibir-bloco" href="/" aria-label="fdp">
              <img
                src={asset("/src/resources/png/fdp.png")}
                width="80"
                height="80"
                alt="minecraft hacked client fdp"
              />
            </Link>
          </div>
          <nav className="display-flex flex-crescer-1">
            <ul
              className={`display-flex flex-crescer-1 flex-enrolar alinhar-itens-centro justificar-conteudo-fim ${styles.nav}`}
            >
              <li className="display-flex alinhar-itens-centro">
                <SearchTrigger />
              </li>
              <li className="display-flex alinhar-itens-centro">
                <LanguageSwitcher />
              </li>
              <li>
                <JuliaNavLink />
              </li>
              <li>
                <Link
                  className="font-size-0-875rem font-weight-500 text-color-gray-200 transition-all transition-duration-150ms transition-ease-in-out hover-text-white"
                  href="/community"
                >
                  {t.nav.discord}
                </Link>
              </li>
              <li>
                <Link
                  className="button-secondary zywl-relativo largura-100porcento text-color-gray-200 transition-all transition-duration-150ms transition-ease-in-out bg-linear-gradient-gray-padding before-content-pointer-none before-content-absolute before-content-inset-0 before-content-border-radius-9999px before-content-bg-opacity-0-3 hover-text-white paredes"
                  href="/donate"
                >
                  <span className="zywl-relativo exibir-inline-flex alinhar-itens-centro">
                    {" "}
                    {t.nav.donateNow}{" "}
                    <span className="margem-esquerda-0-25rem letter-spacing-0 text-color-purple-600 transition-transform transition-duration-150ms transition-ease-in-out c8087">
                      -&gt;
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
