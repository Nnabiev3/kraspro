import type { Service } from "@/data/services";

/** Describes the individual options offered within the current service. */
export default function SubServiceList({ items }: { items?: Service["subServices"] }) {
  if (!items?.length) return null;
  return (
    <div className="service-subservices mt-10">
      <h3 className="mb-4 font-heading text-2xl font-semibold text-ink">What We Can Help With</h3>
      <ul className={`grid gap-4 sm:grid-cols-2${items.length === 3 ? " lg:grid-cols-3" : ""}`}>
        {items.map(({ title, description }) => (
          <li key={title} className="service-option rounded-xl border border-line bg-panel p-5">
            <h4 className="font-semibold text-ink">{title}</h4>
            {description.replace(/\.$/, "") !== title && <p className="mt-2 text-copy">{description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
