"use client";

import Image from "next/image";

import type { CardGridBlock, CardGridCard, ReviewsBlock } from "../schema";
import base from "../styles/base.module.scss";
import s from "../styles/cards.module.scss";
import { CtaButton, Lines } from "./shared";

function Card({ card, variant }: { card: CardGridCard; variant: string }) {
  const icon = card.bulletsIcon ?? "/one-minute/kit/assets/icon-check.svg";
  return (
    <article className={`${s.card} ${s[`card_${variant}`] ?? ""}`}>
      {card.image && variant !== "bullets" && (
        <Image
          src={card.image}
          alt={card.imageAlt ?? ""}
          width={560}
          height={320}
          className={s.cardImg}
          loading="lazy"
        />
      )}
      {(card.title || card.text) && (
        <div className={s.cardText}>
          {card.title && <h3 className={s.cardTitle}>{card.title}</h3>}
          {card.text && <p className={s.cardBody}>{card.text}</p>}
        </div>
      )}
      {card.bullets && card.bullets.length > 0 && (
        <ul className={s.cardBullets}>
          {card.bullets.map((b) => (
            <li key={b} className={s.cardBullet}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={icon} alt="" width={16} height={16} className={s.bulletIcon} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {card.cta && (
        <div className={s.cardCta}>
          <CtaButton cta={card.cta} small />
        </div>
      )}
    </article>
  );
}

export function CardGridBlockView({ block }: { block: CardGridBlock }) {
  const variant = block.cardVariant ?? "text";
  const columns = block.columns ?? Math.min(block.cards.length || 1, 3);
  const gridStyle = {
    "--kit-cols": columns,
  } as React.CSSProperties;

  return (
    <section
      className={`${base.section} ${block.background === "secondary" ? s.bgSecondary : ""}`}
      aria-label={block.title}
    >
      <div className={base.container}>
        {(block.title || block.subtitle) && (
          <div className={`${s.head} ${block.align === "left" ? s.headLeft : ""}`}>
            {block.title && (
              <h2 className={base.h2}>
                <Lines text={block.title} />
              </h2>
            )}
            {block.subtitle && (
              <p className={`${base.bodyL} ${s.subtitle}`}>
                <Lines text={block.subtitle} />
              </p>
            )}
          </div>
        )}

        <div
          className={`${s.grid} ${block.firstWide ? s.gridFirstWide : ""} ${s[`gridCols${columns}`] ?? ""}`}
          style={gridStyle}
          data-variant={variant}
        >
          {block.cards.map((card, i) => (
            <Card key={i} card={card} variant={variant} />
          ))}
        </div>

        {block.cta && (
          <div className={s.centerCta}>
            <CtaButton cta={block.cta} />
          </div>
        )}
      </div>
    </section>
  );
}

export function ReviewsBlockView({ block }: { block: ReviewsBlock }) {
  return (
    <section className={base.section} aria-label={block.title}>
      <div className={base.container}>
        <div className={s.head}>
          <h2 className={base.h2}>{block.title}</h2>
        </div>
        <div className={s.reviewsTrack}>
          {block.items.map((item) => (
            <article
              key={item.name}
              className={`${s.reviewCard} ${item.highlight ? s.reviewHighlight : ""}`}
            >
              <p className={s.reviewQuoteMark} aria-hidden="true">
                “
              </p>
              <blockquote className={s.reviewQuote}>{item.quote}</blockquote>
              <footer className={s.reviewFooter}>
                {item.avatar && (
                  <Image
                    src={item.avatar}
                    alt=""
                    width={48}
                    height={48}
                    className={s.reviewAvatar}
                  />
                )}
                <div>
                  <p className={s.reviewName}>{item.name}</p>
                  <p className={s.reviewPost}>{item.post}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
