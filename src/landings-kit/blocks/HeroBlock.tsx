"use client";

import Image from "next/image";

import type { HeroBlock } from "../schema";
import base from "../styles/base.module.scss";
import s from "../styles/hero.module.scss";
import { CtaButton, IntellectumLogo, Lines } from "./shared";

function HeroHeader({ block }: { block: HeroBlock }) {
  if (!block.header) return null;
  const { header } = block;
  return (
    <div className={s.heroHeader}>
      <div className={s.heroHeaderInner}>
        {header.logo.includes("intellectum") ? (
          <IntellectumLogo alt={header.logoAlt} />
        ) : (
          <span role="img" aria-label={header.logoAlt}>
            <Image src={header.logo} alt="" width={188} height={55} className={s.heroLogoImg} />
          </span>
        )}
        {header.buttonLabel && (
          <CtaButton
            cta={{ label: header.buttonLabel, href: header.buttonHref ?? "#", variant: "white" }}
            small
          />
        )}
      </div>
    </div>
  );
}

function Chips({ block, mobile = false }: { block: HeroBlock; mobile?: boolean }) {
  if (!block.chips?.length) return null;
  return (
    <>
      {block.chips.map((chip, i) =>
        mobile ? (
          <span key={i} className={`${base.badge} ${s.chipMobile}`}>
            {chip.text}
          </span>
        ) : (
          <span
            key={i}
            className={`${base.badge} ${s.chip}`}
            style={{ left: `${chip.x}%`, top: `${chip.y}%` }}
          >
            {chip.text}
          </span>
        ),
      )}
    </>
  );
}

function CenteredContent({ block }: { block: HeroBlock }) {
  return (
    <div className={s.centerCol}>
      {block.badges && block.badges.length > 0 && (
        <div className={s.badges}>
          {block.badges.map((badge) => (
            <span key={badge} className={`${base.badge} ${block.theme === "dark" ? "" : base.badgeLight}`}>
              {badge}
            </span>
          ))}
        </div>
      )}
      <h1 className={`${base.h1} ${s.title}`}>
        <Lines text={block.title} />
      </h1>
      {block.subtitle && (
        <p className={`${base.bodyL} ${s.subtitle}`}>
          <Lines text={block.subtitle} />
        </p>
      )}
      {block.meta && block.meta.length > 0 && (
        <p className={s.meta}>
          {block.meta.map((m) => (
            <span key={m} className={s.metaItem}>
              {m}
            </span>
          ))}
        </p>
      )}
      {(block.cta || block.secondaryCta) && (
        <div className={s.ctaRow}>
          {block.cta && <CtaButton cta={block.cta} />}
          {block.secondaryCta && <CtaButton cta={block.secondaryCta} />}
        </div>
      )}
    </div>
  );
}

function CourseContent({ block }: { block: HeroBlock }) {
  return (
    <div className={s.courseGrid}>
      <div className={s.courseInfo}>
        <h1 className={s.courseTitle}>
          <Lines text={block.title} />
        </h1>
        {block.subtitle && (
          <p className={`${base.bodyM} ${s.courseText}`}>
            <Lines text={block.subtitle} />
          </p>
        )}
        {block.bulletsTitle && <p className={s.courseBulletsTitle}>{block.bulletsTitle}</p>}
        {block.bullets && block.bullets.length > 0 && (
          <ul className={s.courseBullets}>
            {block.bullets.map((b) => (
              <li key={b} className={s.courseBullet}>
                <span className={s.checkIcon} aria-hidden="true">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        )}
        {block.cta && <CtaButton cta={block.cta} />}
      </div>

      <div className={s.courseProgram}>
        {block.programTitle && <h2 className={s.programTitle}>{block.programTitle}</h2>}
        <ul className={s.moduleList}>
          {block.modules?.map((mod) => (
            <li key={mod.label} className={s.moduleRow}>
              <div className={s.moduleText}>
                <p className={s.moduleLabel}>{mod.label}</p>
                <p className={s.moduleName}>{mod.title}</p>
                <CtaButton cta={{ label: mod.ctaLabel, href: mod.ctaHref }} small />
              </div>
              {mod.image && (
                <Image
                  src={mod.image}
                  alt={mod.imageAlt ?? ""}
                  width={324}
                  height={84}
                  className={s.moduleImg}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HeroBlockView({ block }: { block: HeroBlock }) {
  const dark = block.theme === "dark";
  const variantClass =
    block.variant === "centered" || block.variant === "panel"
      ? s.centered
      : block.variant === "split"
        ? s.split
        : s.course;

  return (
    <section
      className={`${s.hero} ${variantClass} ${dark ? s.dark : ""}`}
      aria-label={block.title.replace(/\n/g, " ")}
    >
      {block.background && (
        <Image
          src={block.background}
          alt={block.backgroundAlt ?? ""}
          fill
          priority
          sizes="100vw"
          className={s.bg}
        />
      )}
      <HeroHeader block={block} />

      <div className={base.container}>
        {block.variant === "course" ? (
          <CourseContent block={block} />
        ) : block.variant === "split" ? (
          <div className={`${s.splitGrid} ${block.mediaPosition === "left" ? s.splitReverse : ""}`}>
            <div className={s.splitText}>
              {block.badges && block.badges.length > 0 && (
                <div className={s.badges}>
                  {block.badges.map((badge) => (
                    <span key={badge} className={base.badge}>
                      {badge}
                    </span>
                  ))}
                </div>
              )}
              <h1 className={`${base.h0} ${s.title}`}>
                <Lines text={block.title} />
              </h1>
              {block.subtitle && (
                <p className={`${base.bodyL} ${s.subtitle}`}>
                  <Lines text={block.subtitle} />
                </p>
              )}
              {(block.cta || block.secondaryCta) && (
                <div className={s.ctaRow}>
                  {block.cta && <CtaButton cta={block.cta} />}
                  {block.secondaryCta && <CtaButton cta={block.secondaryCta} />}
                </div>
              )}
            </div>
            {block.media && (
              <div className={s.splitMedia}>
                <Image src={block.media} alt={block.mediaAlt ?? ""} width={704} height={768} />
              </div>
            )}
          </div>
        ) : (
          <>
            <CenteredContent block={block} />
            <div className={s.chipsMobileRow}>
              <Chips block={block} mobile />
            </div>
            {block.variant === "panel" && block.media && (
              <div className={s.panelMedia}>
                <Image
                  src={block.media}
                  alt={block.mediaAlt ?? ""}
                  width={1200}
                  height={800}
                  priority={false}
                />
              </div>
            )}
            {block.panelCards && block.panelCards.length > 0 && (
              <ul className={s.panelCards}>
                {block.panelCards.map((card) => (
                  <li key={card.title} className={s.panelCard}>
                    {card.image && (
                      <Image src={card.image} alt={card.imageAlt ?? ""} width={340} height={200} />
                    )}
                    <p className={s.panelCardTitle}>{card.title}</p>
                    <p className={s.panelCardText}>{card.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <Chips block={block} />
    </section>
  );
}
