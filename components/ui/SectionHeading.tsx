/** Renders a reusable section heading and optional introduction. */
export default function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8 md:mb-10">
      <h2 className="text-pretty font-heading text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-lg text-copy">{description}</p>}
    </div>
  );
}
