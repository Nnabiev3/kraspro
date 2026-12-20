import { notFound } from "next/navigation";
import ServicePageLayout from "@/components/service/ServicePageLayout";
import QuoteForm from "@/components/forms/QuoteForm";
import { services } from "@/data/services";
import { serviceDefaults } from "@/lib/cms/pages";
import { editedMetadata, readService } from "@/lib/cms/public";

export const dynamicParams = false;
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? editedMetadata(`/services/${service.slug}`, serviceDefaults(service)) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const content = await readService(service);
  return <ServicePageLayout service={content} quoteForm={<QuoteForm defaultService={service.slug} sourcePage={`/services/${service.slug}`} />} />;
}
