"use client";

import { BannerBlockView, LeadFormBlockView, StatsBlockView } from "./blocks/BannerBlock";
import { CardGridBlockView, ReviewsBlockView } from "./blocks/CardGridBlock";
import { FeatureCardBlockView, FeatureTabsBlockView } from "./blocks/FeatureBlock";
import { FooterBlockView, HeaderBlockView } from "./blocks/HeaderFooterBlock";
import { HeroBlockView } from "./blocks/HeroBlock";
import { FaqBlockView, StepsBlockView, StepsListBlockView } from "./blocks/StepsFaqBlock";
import type { KitBlock, KitLandingPageSpec } from "./schema";
import base from "./styles/base.module.scss";

function renderBlock(block: KitBlock) {
  switch (block.type) {
    case "header":
      return <HeaderBlockView key="header" block={block} />;
    case "hero":
      return <HeroBlockView key="hero" block={block} />;
    case "cardGrid":
      return <CardGridBlockView key={`cardGrid-${block.title}`} block={block} />;
    case "reviews":
      return <ReviewsBlockView key="reviews" block={block} />;
    case "featureTabs":
      return <FeatureTabsBlockView key={`tabs-${block.title}`} block={block} />;
    case "stepsList":
      return <StepsListBlockView key={`stepsList-${block.title}`} block={block} />;
    case "featureCard":
      return <FeatureCardBlockView key={`featureCard-${block.title}`} block={block} />;
    case "steps":
      return <StepsBlockView key={`steps-${block.title}`} block={block} />;
    case "faq":
      return <FaqBlockView key={`faq-${block.title}`} block={block} />;
    case "banner":
      return <BannerBlockView key={`banner-${block.title}`} block={block} />;
    case "leadForm":
      return <LeadFormBlockView key="leadForm" block={block} />;
    case "stats":
      return <StatsBlockView key="stats" block={block} />;
    case "footer":
      return <FooterBlockView key="footer" block={block} />;
  }
}

export function KitLandingRenderer({ spec }: { spec: KitLandingPageSpec }) {
  return <div className={base.page}>{spec.blocks.map((block) => renderBlock(block))}</div>;
}
