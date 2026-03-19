import Image from "next/image";
import Link from "next/link";

const TOOLS = [
  {
    title: "QR Generator",
    description:
      "Generate branded QR codes for approved domains. Download as PNG or JPG with the OneLife logo embedded.",
    href: "/qr-generator",
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
        />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[radial-gradient(circle_at_25%_20%,#d7f5e8_0%,#f3f9f7_35%,#eef4f5_65%,#f7f8f9_100%)]">
      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(12,74,52,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(12,74,52,0.045)_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-24">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <div className="mb-8 flex justify-center">
            <Image
              src="/onelife-logo.png"
              alt="OneLife logo"
              width={120}
              height={120}
              className="h-24 w-24 sm:h-28 sm:w-28"
              priority
            />
          </div>

          <h1 className="mb-4 font-[family-name:var(--font-display)] text-4xl leading-tight text-slate-900 sm:text-5xl">
            Welcome to OneLife Tools
          </h1>

          <p className="mx-auto max-w-xl text-lg leading-relaxed text-slate-600">
            A collection of branded tools for the OneLife team. Select a tool
            below to get started.
          </p>
        </section>

        {/* Tools Section */}
        <section>
          <h2 className="mb-6 text-center text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Available Tools
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border border-emerald-950/10 bg-white/90 p-6 shadow-sm backdrop-blur transition hover:border-emerald-500/30 hover:shadow-md"
              >
                <div className="mb-4 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-600 transition group-hover:bg-emerald-100">
                  {tool.icon}
                </div>

                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {tool.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>

                <div className="mt-4 flex items-center text-sm font-medium text-emerald-700">
                  Open tool
                  <svg
                    className="ml-1 h-4 w-4 transition group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
