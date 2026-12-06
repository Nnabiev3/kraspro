import { isConfirmed } from "@/data/site";
import { readGeneral, readServices } from "@/lib/cms/public";
import QuoteFormFields from "./QuoteFormFields";

export default async function QuoteForm({ sourcePage = "" }: { sourcePage?: string }) {
  const [{ phone }, services] = await Promise.all([readGeneral(), readServices()]);
  const options = services.map(({ slug, navLabel }) => ({ slug, label: navLabel }));

  return <QuoteFormFields options={options} phone={isConfirmed(phone) ? phone : ""} sourcePage={sourcePage} />;
}
