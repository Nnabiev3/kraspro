import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import { ArrowUpRight, ClipboardList, Mail, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { isConfirmed } from "@/data/site";

type ContactProps = { title: string; callLabel: string; formLabel: string; emailLabel: string; phone: string; email: string };

export default function HomeContact({ title, callLabel, formLabel, emailLabel, phone, email }: ContactProps) {
  const actions = [
    ...(isConfirmed(phone) ? [{ href: phoneHref(phone), label: callLabel, detail: formatPhoneDisplay(phone), Icon: Phone }] : []),
    { href: "#quote", label: formLabel, detail: "", Icon: ClipboardList },
    ...(isConfirmed(email) ? [{ href: `mailto:${email}`, label: emailLabel, detail: email, Icon: Mail }] : []),
  ];

  return (
    <section aria-label={title} className="contrast-block hidden bg-navy py-10 md:block md:py-16">
      <Container>
        <SectionHeading title={title} />
        <ul className="grid gap-4 sm:flex">
          {actions.map(({ href, label, detail, Icon }) => (
            <li key={href} className="min-w-0 flex-1">
              <a href={href} className="flex h-full min-h-20 items-center gap-3 rounded-2xl border border-line bg-panel px-5 py-4 transition-colors hover:border-accent hover:bg-wash">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{label}</span>
                  {detail && <span className="block break-words text-sm text-copy">{detail}</span>}
                </span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
