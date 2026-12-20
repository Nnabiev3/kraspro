import Link from "next/link";
import HomeownerReviews from "@/components/sections/HomeownerReviews";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Container from "@/components/ui/Container";
import Hero from "@/components/sections/Hero";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import { isConfirmed } from "@/data/site";
import { legacyPrivacyParagraphs, privacyDefaults } from "@/lib/cms/pages";
import { editedMetadata, readGeneral, readPage } from "@/lib/cms/public";
import { formatPhoneDisplay, phoneHref } from "@/lib/phone";

export const generateMetadata = () => editedMetadata("/privacy", privacyDefaults);

export default async function PrivacyPage() {
  const [content, general] = await Promise.all([readPage("/privacy", privacyDefaults), readGeneral()]);
  const background = generatedHeroPhoto("privacy");
  const paragraphs = content.paragraphs.filter(paragraph => !legacyPrivacyParagraphs.includes(paragraph.trim()));
  const linkStyle = "font-semibold text-accent underline underline-offset-4";
  return <>
    <Hero eyebrow={general.name} title={content.title}
      description="How we handle information from website visits and project inquiries."
      image={background ?? deckCover}
      breadcrumb={<Breadcrumbs current={{ label: "Privacy", href: "/privacy" }} inline />}
      showCredentials={false} quoteHref="/contact" quoteLabel="Ask a Privacy Question" />
    <section className="py-10 md:py-16">
      <Container>
        <article className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-copy">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-muted">Last updated: {content.policyUpdated}</p>
            {(paragraphs.length ? paragraphs : privacyDefaults.paragraphs).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          {content.policySections.map(({ title, description }, index) => (
            <section key={index}>
              <h2 className="font-heading text-xl font-semibold text-ink md:text-2xl">{title}</h2>
              <p className="mt-2">{description}</p>
            </section>
          ))}
          <section aria-labelledby="privacy-contact" className="rounded-2xl border border-line bg-tint p-5 md:p-6">
            <h2 id="privacy-contact" className="font-heading text-xl font-semibold text-ink">Contact KrasPro about privacy</h2>
            <p className="mt-2">
              <Link href="/contact" className={linkStyle}>Use the contact page</Link>
              {isConfirmed(general.phone) && <> or call <a href={phoneHref(general.phone)} className={linkStyle}>{formatPhoneDisplay(general.phone)}</a></>}.
              Please don’t include sensitive information in your first message.
            </p>
            {isConfirmed(general.email) && <p className="mt-2"><a href={`mailto:${general.email}`} className={`${linkStyle} break-words`}>{general.email}</a></p>}
          </section>
          <p className="text-sm">Map provider: <a href="https://osmfoundation.org/wiki/Privacy_Policy" className={linkStyle}>OpenStreetMap Foundation Privacy Policy</a>.</p>
        </article>
      </Container>
    </section>
    <HomeownerReviews />
  </>;
}
