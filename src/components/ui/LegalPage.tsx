import { PageHeader } from "@/components/ui/PageHeader";

interface LegalSection {
  heading: string;
  body: string;
}

interface LegalPageProps {
  slug: string;
  title: string;
  description: string;
  sections: LegalSection[];
}

export function LegalPage({ slug, title, description, sections }: LegalPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={title}
        description={description}
        crumbs={[
          { href: "/", label: "Home" },
          { href: `/${slug}`, label: title },
        ]}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        {sections.map((s) => (
          <section key={s.heading} className="glass rounded-3xl p-7">
            <h2 className="text-lg font-bold">{s.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed opacity-75">{s.body}</p>
          </section>
        ))}
        <p className="text-xs opacity-50">Last updated: July 2026</p>
      </div>
    </>
  );
}
