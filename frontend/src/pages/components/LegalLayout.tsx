import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export interface LegalSection {
  title: string;
  body: ReactNode;
}

interface LegalLayoutProps {
  title: string;
  sections: LegalSection[];
  lastUpdated: string;
  notice?: ReactNode;
  backTo?: { to: string; label: string };
}

export function LegalLayout({
  title,
  sections,
  lastUpdated,
  notice,
  backTo,
}: LegalLayoutProps) {
  return (
    <main className="min-h-screen bg-ivory px-4 py-10 sm:px-6 sm:py-14">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white px-6 py-10 shadow-[0_2px_20px_rgba(37,42,36,0.07)] sm:px-12">
        <h1 className="text-3xl font-bold tracking-tight text-charcoal">{title}</h1>
        <p className="mt-2 text-sm text-secondary">Last updated: {lastUpdated}</p>

        {notice && (
          <div className="mt-6 rounded-lg bg-ivory px-4 py-3 text-sm text-charcoal">
            {notice}
          </div>
        )}

        {sections.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="text-lg font-semibold text-charcoal">{section.title}</h2>
            <div className="mt-2 text-sm leading-7 text-secondary">{section.body}</div>
          </section>
        ))}

        {/* {backTo && (
          <Link to={backTo.to} className="mt-10 inline-block text-sm font-semibold text-forest hover:underline">
            {backTo.label}
          </Link>
        )} */}
      </article>
    </main>
  );
}
