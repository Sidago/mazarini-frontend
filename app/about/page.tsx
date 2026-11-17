import Image from "next/image";
import type { Metadata } from "next";
import { getAbout } from "@/lib/api/about";
import { buildMetadata } from "@/lib/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const about = await getAbout();
    return buildMetadata({
      seo: about.seo,
      fallbackTitle: "About Us",
      fallbackDescription: about.introDiscription ?? about.heroText ?? "Mazarini Inc. is a self-performing union WBE / DBE / SBSA construction company providing a broad range of government and commercial construction services.",
      fallbackImage: about.heroImage,
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "About Us",
      fallbackDescription: "Mazarini Inc. is a self-performing union WBE / DBE / SBSA construction company providing a broad range of government and commercial construction services.",
    });
  }
}
import { getStrapiMediaUrl } from "@/lib/api/client";
import { FadeIn } from "@/components/ui/fade-in";
import { UnionCertificationsSection } from "@/components/about/union-certifications-section";
import { NumbersMarquee } from "@/components/about/numbers-marquee";
import { LeadershipBlocksSection } from "@/components/about/leadership-blocks-section";
import { CultureSection } from "@/components/about/culture-section";
import { CoreValuesSection } from "@/components/about/core-values-section";
import { LifeSection } from "@/components/about/life-section";
import { IntroSection } from "@/components/home/intro-section";
import type { About as AboutType } from "@/lib/types/strapi";
import { ImgOrVideoHero } from "@/components/common/img-video-hero";
import { YouMightBeInterested } from "@/components/common/you-might-be-interested";

export const revalidate = 300;

const FALLBACK_ABOUT: AboutType = {
  id: 0,
  documentId: "",
  title: "About Us",
  heroTitle: "About Us",
  heroText: "Learn more about who we are and what we do.",
  heroVideo: null,
  heroImage: null,
  heroCtaText: null,
  heroCtaUrl: null,
  introHeading: null,
  introHighlight: null,
  introDiscription: null,
  timelineHeading: null,
  timelineDescription: null,
  blocks: [],
  stats: [],
  leadershipHeading: null,
  leadershipDescription: null,
  leadershipBlocks: [],
  unionHeading: null,
  unionDescription: null,
  certifications: [],
  cultureHeading: null,
  cultureDescription: null,
  cultureWatermark: null,
  cultureCards: [],
  coreValuesImage: null,
  coreValues: [],
  lifeHeading: null,
  lifeDescription: null,
  lifeImages: [],
};

export default async function About(): Promise<React.ReactElement> {
  let about: AboutType = FALLBACK_ABOUT;

  try {
    about = await getAbout();
  } catch {
    // Strapi unavailable or permissions not set — render with fallback data
  }

  return (
    <>
      <ImgOrVideoHero
        title={about.heroTitle}
        text={about.heroText}
        heroVideo={about.heroVideo}
        heroImage={about.heroImage}
        ctaText={about.heroCtaText}
        ctaUrl={about.heroCtaUrl}
      />

      <IntroSection
        heading={about.introHeading}
        highlightText={about.introHighlight}
        description={about.introDiscription}
      />

      <NumbersMarquee stats={about.stats} />

      <UnionCertificationsSection
        heading={about.unionHeading}
        description={about.unionDescription}
        certifications={about.certifications ?? []}
      />

      <CoreValuesSection
        image={about.coreValuesImage}
        values={about.coreValues}
      />

     {/* 

      <LeadershipBlocksSection
        heading={about.leadershipHeading}
        description={about.leadershipDescription}
        blocks={about.leadershipBlocks}
      />

     */}

      <CultureSection
        heading={about.cultureHeading}
        description={about.cultureDescription}
        watermark={about.cultureWatermark}
        cards={about.cultureCards}
      />

      <LifeSection
        heading={about.lifeHeading}
        description={about.lifeDescription}
        images={about.lifeImages}
      />

      <YouMightBeInterested />
    </>
  );
}
