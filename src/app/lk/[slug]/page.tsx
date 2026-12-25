import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { KitLandingRenderer } from "@/landings-kit/KitLandingRenderer";
import { getKitLandingSlugs, loadKitLandingSpec } from "@/landings-kit/loader";
import "@/landings-kit/styles/fonts.scss";

interface KitLandingRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getKitLandingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: KitLandingRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const spec = loadKitLandingSpec(slug);

  if (!spec) {
    return {};
  }

  return {
    title: spec.meta.title,
    description: spec.meta.description,
    robots: spec.meta.noIndex ? { index: false, follow: false } : undefined,
  };
}

export default async function KitLandingPage({ params }: KitLandingRouteProps) {
  const { slug } = await params;
  const spec = loadKitLandingSpec(slug);

  if (!spec) {
    notFound();
  }

  return <KitLandingRenderer spec={spec} />;
}
