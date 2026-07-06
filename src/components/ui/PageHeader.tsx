import Link from "next/link";
import { site } from "@/lib/site";

interface Crumb {
  href: string;
  label: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: Crumb[];
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href}`,
    })),
  };
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
}: PageHeaderProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-6 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs)),
        }}
      />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-xs opacity-70">
          {crumbs.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === crumbs.length - 1 ? (
                <span aria-current="page" className="font-medium text-cyan-brand">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-electric-400">
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-cyan-brand">
        {eyebrow}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg opacity-70">{description}</p>
    </div>
  );
}
