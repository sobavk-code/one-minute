"use client";

import Image from "next/image";

import type { FooterBlock, HeaderBlock } from "../schema";
import base from "../styles/base.module.scss";
import s from "../styles/header-footer.module.scss";
import { CtaButton, IntellectumLogo, Lines } from "./shared";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  if (src.includes("intellectum")) {
    return <IntellectumLogo alt={alt} />;
  }
  return (
    <span role="img" aria-label={alt}>
      <Image src={src} alt="" width={188} height={55} className={s.logoImg} />
    </span>
  );
}

export function HeaderBlockView({ block }: { block: HeaderBlock }) {
  return (
    <header className={`${s.header} ${block.variant === "landing" ? s.headerLanding : ""}`}>
      <div className={`${block.variant === "landing" ? s.headerInnerWide : base.container} ${s.headerInner}`}>
        <LogoImage src={block.logo} alt={block.logoAlt} />
        {block.button && <CtaButton cta={block.button} small />}
      </div>
    </header>
  );
}

export function FooterBlockView({ block }: { block: FooterBlock }) {
  return (
    <footer className={s.footer}>
      <div className={s.footerInner}>
        <div className={s.footerTop}>
          <div className={s.footerBrand}>
            <LogoImage src={block.logo} alt={block.logoAlt} />
            {block.registryNote && (
              <div className={s.registry}>
                <Image src="/one-minute/kit/assets/logo-registry.svg" alt="" width={40} height={40} />
                <p className={s.registryText}>
                  {block.registryNote.map((line, i) => (
                    <span key={i} className={s.registryLine}>
                      <Lines text={line} />
                    </span>
                  ))}
                </p>
              </div>
            )}
          </div>

          {(block.supportLinks || block.socials) && (
            <div className={s.footerCols}>
              {block.supportLinks && (
                <nav className={s.footerCol} aria-label={block.supportTitle}>
                  {block.supportTitle && <p className={s.colTitle}>{block.supportTitle}</p>}
                  <ul className={s.colList}>
                    {block.supportLinks.map((link) => (
                      <li key={link.label}>
                        <a className={s.colLink} href={link.href}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {block.socials && (
                <div className={s.footerCol}>
                  {block.socialTitle && <p className={s.colTitle}>{block.socialTitle}</p>}
                  <ul className={s.socialList}>
                    {block.socials.map((social) => (
                      <li key={social.label}>
                        <a className={s.socialLink} href={social.href} aria-label={social.label}>
                          <Image src={social.icon} alt="" width={32} height={32} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div className={s.footerBottom}>
          {block.legalLinks && (
            <ul className={s.legalList}>
              {block.legalLinks.map((link) => (
                <li key={link.label}>
                  <a className={s.legalLink} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className={s.copyright}>{block.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
