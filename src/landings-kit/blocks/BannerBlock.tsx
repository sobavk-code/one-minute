"use client";

import Image from "next/image";

import type { BannerBlock, LeadFormBlock, StatsBlock } from "../schema";
import base from "../styles/base.module.scss";
import s from "../styles/banner.module.scss";
import { CtaButton, Lines } from "./shared";

export function BannerBlockView({ block }: { block: BannerBlock }) {
  const dark = block.theme === "dark";
  return (
    <section
      className={`${s.banner} ${dark ? s.bannerDark : ""} ${block.align === "left" ? s.bannerLeft : ""}`}
      aria-label={block.title}
    >
      {block.background && (
        <Image
          src={block.background}
          alt={block.backgroundAlt ?? ""}
          fill
          sizes="100vw"
          className={`${s.bannerBg} ${block.backgroundFit === "contain" ? s.bannerBgContain : ""}`}
        />
      )}
      <div className={base.container}>
        <div className={s.bannerContent}>
          <h2 className={base.h2}>
            <Lines text={block.title} />
          </h2>
          {block.text && (
            <p className={`${base.bodyL} ${s.bannerText}`}>
              <Lines text={block.text} />
            </p>
          )}
          {block.cta && <CtaButton cta={block.cta} />}
        </div>
      </div>
    </section>
  );
}

export function LeadFormBlockView({ block }: { block: LeadFormBlock }) {
  return (
    <section className={s.lead} aria-label={block.title}>
      {block.background && (
        <Image
          src={block.background}
          alt={block.backgroundAlt ?? ""}
          fill
          sizes="100vw"
          className={s.bannerBg}
        />
      )}
      <div className={base.container}>
        <div className={s.leadContent}>
          <h2 className={base.h2}>
            <Lines text={block.title} />
          </h2>
          {block.text && (
            <p className={`${base.bodyL} ${s.leadText}`}>
              <Lines text={block.text} />
            </p>
          )}

          <form
            className={s.form}
            action={block.submitUrl ?? "/api/sendsay"}
            method="post"
          >
            {block.fields.map((field) => (
              <label key={field.name} className={s.field}>
                <span className={s.fieldLabel}>
                  {field.label}
                  {field.required && <span className={s.required}> *</span>}
                </span>
                {field.type === "select" ? (
                  <select
                    name={field.name}
                    required={field.required}
                    defaultValue=""
                    className={s.input}
                  >
                    <option value="" disabled>
                      {field.placeholder ?? field.label}
                    </option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    placeholder={field.placeholder}
                    className={s.input}
                  />
                )}
              </label>
            ))}

            {block.consents.map((consent) => (
              <label key={consent.text} className={s.consent}>
                <input type="checkbox" required className={s.checkbox} />
                <span>
                  {consent.text}{" "}
                  <a href={consent.href} className={s.consentLink}>
                    подробнее
                  </a>
                </span>
              </label>
            ))}

            <button type="submit" className={`${base.btn} ${s.submit}`}>
              {block.submitLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function StatsBlockView({ block }: { block: StatsBlock }) {
  return (
    <section className={base.sectionCompact} aria-label="Цифры">
      <div className={base.container}>
        <ul className={s.statsRow}>
          {block.items.map((item) => (
            <li key={item.label} className={s.statItem}>
              <p className={s.statValue}>{item.value}</p>
              <p className={s.statLabel}>{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
