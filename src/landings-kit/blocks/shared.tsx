import { Fragment } from "react";

import type { KitCta } from "../schema";
import base from "../styles/base.module.scss";

/** Текст с ручными переносами строк через \n */
export function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

export function CtaButton({
  cta,
  small = false,
}: {
  cta: KitCta;
  small?: boolean;
}) {
  const variantClass =
    cta.variant === "white"
      ? base.btnWhite
      : cta.variant === "blue"
        ? base.btnBlue
        : "";
  return (
    <a
      className={`${base.btn} ${variantClass} ${small ? base.btnSmall : ""}`}
      href={cta.href}
    >
      {cta.label}
    </a>
  );
}

/** Логотип «Интеллектум»: знак + текстовый логотип (SB Sans Display). */
export function IntellectumLogo({ alt }: { alt: string }) {
  return (
    <span className={base.logoIntellectum} role="img" aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/one-minute/kit/assets/logo-intellectum-mark.svg" alt="" width={32} height={30} />
      <span className={base.logoIntellectumText}>Интеллектум</span>
    </span>
  );
}
