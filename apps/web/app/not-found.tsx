import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Header } from "@/components/header";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { buttonClass } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
};

const destinations = [
  { href: "/", label: "Home", description: "Start from the beginning" },
  ...NAV_LINKS,
  { href: `mailto:${SITE.contactEmail}`, label: "Contact us", description: "Tell us about a broken link" },
];

const legal = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="relative isolate flex flex-1 flex-col overflow-hidden pt-6 sm:pt-10">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[0.2em] left-1/2 -z-10 -translate-x-1/2 bg-gradient-to-b from-ink/[0.07] to-transparent to-80% bg-clip-text font-display text-[clamp(14rem,44vw,40rem)] leading-none font-bold tracking-[-0.07em] text-transparent select-none"
          >
            404
          </p>

          <Container className="grid items-start gap-12 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <div className="lg:pt-5">
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-muted uppercase">
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
                Error 404
              </p>
              <h1 className="mt-6 font-display text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
                We can’t find that page.
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                The link may be out of date, or the page has moved. Everything else is right where you left it.
              </p>
              <Link href="/" className={`${buttonClass({ size: "lg" })} mt-9`}>
                Back to home
              </Link>
            </div>

            <nav aria-label="Where to go next">
              <ul className="border-t border-white/10">
                {destinations.map((item) => (
                  <li key={item.href} className="border-b border-white/10">
                    <Link href={item.href} className="group flex items-center justify-between gap-6 py-5">
                      <span>
                        <span className="block font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">{item.description}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>

          <Container className="mt-auto">
            <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-sm text-muted sm:flex-row">
              <p>
                © {SITE.year} {SITE.name}
              </p>
              <ul className="flex gap-6">
                {legal.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
