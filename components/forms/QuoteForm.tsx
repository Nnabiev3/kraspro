import { isConfirmed } from "@/data/site";
import { readGeneral, readServices } from "@/lib/cms/public";
import QuoteFormFields from "./QuoteFormFields";

/** The same request-a-visit card is used everywhere a public quote form is rendered. */
export default async function QuoteForm({ sourcePage = "", defaultService = "", title }: {
  sourcePage?: string;
  title?: string;
  defaultService?: string;
}) {
  const [{ phone }, services] = await Promise.all([readGeneral(), readServices()]);
  const options = services.map(({ slug, navLabel }) => ({ slug, label: navLabel }));

  return (
    <div className="quote-card light-surface min-w-0 rounded-2xl border border-line bg-panel p-4 text-copy md:p-8">
      {title && <h2 className="mb-5 font-heading text-2xl font-semibold text-ink">{title}</h2>}
      <QuoteFormFields options={options} phone={isConfirmed(phone) ? phone : ""} sourcePage={sourcePage} defaultService={defaultService} />
    </div>
  );
}
