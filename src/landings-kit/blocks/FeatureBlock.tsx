"use client";

import { useState } from "react";
import Image from "next/image";

import type { FeatureCardBlock, FeatureTabsBlock } from "../schema";
import base from "../styles/base.module.scss";
import s from "../styles/feature.module.scss";
import { CtaButton, Lines } from "./shared";

export function FeatureTabsBlockView({ block }: { block: FeatureTabsBlock }) {
  const [active, setActive] = useState(0);
  const current = block.tabs[active];

  return (
    <section
      className={`${s.tabsSection} ${block.onPanel ? s.tabsOnPanel : ""}`}
      aria-label={block.title}
    >
      <div className={base.container}>
        <h2 className={`${base.h2} ${block.onPanel ? s.tabsTitleCenter : s.tabsTitle}`}>
          <Lines text={block.title} />
        </h2>

        <div className={s.tabsGrid}>
          <div className={s.tabsCol}>
            <ul className={s.tabsList} role="tablist" aria-label={block.title}>
              {block.tabs.map((tab, i) => {
                const isActive = i === active;
                return (
                  <li key={tab.title} className={s.tabItem}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`${s.tabButton} ${isActive ? s.tabButtonActive : ""}`}
                      onClick={() => setActive(i)}
                    >
                      <span className={s.tabTitle}>{tab.title}</span>
                      {isActive && <span className={s.tabText}>{tab.text}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            {block.cta && (
              <div className={s.tabsCta}>
                <CtaButton cta={block.cta} />
              </div>
            )}
          </div>

          <div className={s.preview} role="tabpanel">
            {current.image ? (
              <Image
                src={current.image}
                alt={current.imageAlt ?? ""}
                width={672}
                height={680}
                className={s.previewImg}
              />
            ) : (
              <div className={s.previewPlaceholder}>
                <p className={s.previewPlaceholderTitle}>{current.title}</p>
                <p className={s.previewPlaceholderText}>{current.text}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureCardBlockView({ block }: { block: FeatureCardBlock }) {
  const centered = Boolean(block.subtitle);
  return (
    <section className={base.section} aria-label={block.title}>
      <div className={base.container}>
        <div className={`${s.fcHead} ${centered ? s.fcHeadCenter : ""}`}>
          <h2 className={base.h2}>
            <Lines text={block.title} />
          </h2>
          {block.subtitle && (
            <p className={`${base.bodyL} ${s.fcSubtitle}`}>
              <Lines text={block.subtitle} />
            </p>
          )}
        </div>

        <article className={s.fcCard}>
          <div className={s.fcText}>
            {block.cardTitle && <h3 className={s.fcCardTitle}>{block.cardTitle}</h3>}
            {block.text && <p className={s.fcTextBody}>{block.text}</p>}

            {block.variant === "bullets" && block.bullets && (
              <ul className={s.fcBullets}>
                {block.bullets.map((b) => (
                  <li key={b} className={s.fcBullet}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/one-minute/kit/assets/icon-check.svg" alt="" width={16} height={16} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {block.variant === "stats" && block.stats && (
              <ul className={s.fcStats}>
                {block.stats.map((row) => (
                  <li key={row} className={s.fcStat}>
                    {row}
                  </li>
                ))}
              </ul>
            )}

            {block.variant === "scenarios" && (
              <>
                {block.scenarioIntro && <p className={s.fcScenarioIntro}>{block.scenarioIntro}</p>}
                <div className={s.fcScenarioCols}>
                  {block.scenarioColumns?.map((col, ci) => (
                    <ul key={ci} className={s.fcScenarioList}>
                      {col.map((item) => (
                        <li key={item} className={s.fcScenarioItem}>
                          <span className={s.fcScenarioArrow} aria-hidden="true">
                            →
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
                {block.scenarioLink && (
                  <a className={s.fcScenarioLink} href={block.scenarioLink.href}>
                    {block.scenarioLink.label} →
                  </a>
                )}
              </>
            )}

            {block.cta && (
              <div className={s.fcCta}>
                <CtaButton cta={block.cta} />
              </div>
            )}
          </div>

          {block.media && block.variant !== "scenarios" && (
            <div className={s.fcMedia}>
              <Image
                src={block.media}
                alt={block.mediaAlt ?? ""}
                width={560}
                height={440}
                className={s.fcMediaImg}
                loading="lazy"
              />
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
