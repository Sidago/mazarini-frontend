import { FadeIn } from "@/components/ui/fade-in";
import type { Certification } from "@/lib/types/strapi";

interface UnionCertificationsSectionProps {
  heading: string | null;
  description: string | null;
  certifications: Certification[];
}

export function UnionCertificationsSection({
  heading,
  description,
  certifications,
}: UnionCertificationsSectionProps): React.ReactElement | null {
  if (!heading && !description && certifications.length === 0) return null;

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left — heading + union affiliations */}
        <FadeIn direction="left" duration={0.7}>
          {heading && (
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight tracking-tight font-serif mb-6">
              {heading}
            </h2>
          )}
          {description && (
            <p className="text-base lg:text-lg text-neutral-500 leading-relaxed max-w-xl">
              {description}
            </p>
          )}
        </FadeIn>

        {/* Right — certifications */}
        {certifications.length > 0 && (
          <FadeIn direction="right" delay={0.2} duration={0.7}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-4 lg:pt-4">
              Certifications
            </h3>
            <ul className="border-b border-neutral-200">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 border-t border-neutral-200 py-4">
                  <span className="sm:w-32 flex-none text-xl font-bold text-primary font-serif">
                    {cert.code}
                  </span>
                  <span className="text-base text-neutral-700 leading-snug">
                    {cert.name}
                    {cert.agency && (
                      <span className="block text-sm text-neutral-400 mt-0.5">
                        {cert.agency}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
