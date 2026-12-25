"use client";

import { useState } from "react";
import Image from "next/image";

import type { FaqBlock, StepsBlock, StepsListBlock } from "../schema";
import base from "../styles/base.module.scss";
import s from "../styles/steps-faq.module.scss";
import { CtaButton, Lines } from "./shared";

export function StepsBlockView({ block }: { block: StepsBlock }) {
  return (
    <section className={base.section} aria-label={block.title}>
      <div className={base.container}>
        <div className={s.head}>
          <h2 className={base.h2}>
            <Lines text={block.title} />
          </h2>
        </div>

        <ol className={s.stepsGrid}>
          {block.steps.map((step) => (
            <li key={step.title} className={s.stepCard}>
              <h3 className={s.stepTitle}>{step.title}</h3>
              <p className={s.stepText}>{step.text}</p>
              {step.chips && step.chips.length > 0 && (
                <ul className={s.stepChips}>
                  {step.chips.map((chip) => (
                    <li key={chip} className={s.stepChip}>
                      {chip}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        {block.footnote && (
          <p className={s.footnote}>
            {block.footnote.text}{" "}
            {block.footnote.linkLabel && block.footnote.linkHref && (
              <a className={s.footnoteLink} href={block.footnote.linkHref}>
                {block.footnote.linkLabel}
              </a>
            )}
          </p>
        )}

        {block.cta && (
          <div className={s.centerCta}>
            <CtaButton cta={block.cta} />
          </div>
        )}
      </div>
    </section>
  );
}

export function StepsListBlockView({ block }: { block: StepsListBlock }) {
  return (
    <section className={base.section} aria-label={block.title}>
      <div className={base.container}>
        <div className={s.head}>
          <h2 className={base.h2}>
            <Lines text={block.title} />
          </h2>
        </div>

        <ol className={s.listRows}>
          {block.items.map((item, i) => (
            <li key={i} className={s.listRow}>
              <span className={s.listNumber}>{i + 1}.</span>
              <span className={s.listText}>{item}</span>
            </li>
          ))}
        </ol>

        {block.cta && (
          <div className={s.centerCta}>
            <CtaButton cta={block.cta} />
          </div>
        )}
      </div>
    </section>
  );
}

export function FaqBlockView({ block }: { block: FaqBlock }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      className={`${base.sectionLarge} ${block.tone === "tertiary" ? s.faqTertiary : ""}`}
      aria-label={block.title}
    >
      <div className={block.width === "wide" ? s.faqWide : base.container}>
        <h2 className={`${base.h2} ${s.faqTitle}`}>{block.title}</h2>

        <div className={s.faqLayout}>
          {block.illustration && (
            <div className={s.faqIllustration} aria-hidden="true">
              <Image
                src={block.illustration}
                alt=""
                width={300}
                height={420}
                className={s.faqIllustrationImg}
              />
            </div>
          )}

          <div className={s.faqMain}>

            <div className={s.faqList}>
              {block.items.map((item, i) => {
                const open = openIndex === i;
                return (
                  <article
                    key={item.question}
                    className={`${s.faqItem} ${open ? s.faqItemOpen : ""}`}
                  >
                    <h3 className={s.faqQuestionWrap}>
                      <button
                        type="button"
                        className={s.faqQuestion}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => setOpenIndex(open ? -1 : i)}
                      >
                        <span>{item.question}</span>
                        <span className={s.faqToggle} aria-hidden="true">
                          {open ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      className={s.faqPanel}
                      hidden={!open}
                    >
                      <p className={s.faqAnswer}>{item.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
