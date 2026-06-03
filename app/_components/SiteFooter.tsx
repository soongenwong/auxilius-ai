import Link from "next/link";

export function SiteFooter() {
  const cols = [
    {
      title: "Product",
      links: [
        ["For Companies", "/#companies"],
        ["For Talent", "/work"],
        ["Vet Process", "/#vet"],
        ["Pricing", "/#pricing"],
      ],
    },
    {
      title: "Company",
      links: [
        ["About", "#"],
        ["Careers", "#"],
        ["Press", "#"],
        ["Contact", "#"],
      ],
    },
    {
      title: "Legal",
      links: [
        ["Privacy", "#"],
        ["Terms", "#"],
        ["Security", "#"],
      ],
    },
  ];

  return (
    <footer className="border-t border-black bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center border border-black bg-black text-white font-bold">
                M
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Mercor
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-black/70">
              Organizing human intelligence to power the AI economy.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-xs font-semibold uppercase tracking-widest">
                {c.title}
              </div>
              <ul className="mt-4 space-y-2">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-black/80 hover:text-black hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black pt-6 md:flex-row md:items-center">
          <p className="text-xs text-black/60">
            © {new Date().getFullYear()} Mercor, Inc. All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-widest text-black/60">
            San Francisco · Remote
          </p>
        </div>
      </div>
    </footer>
  );
}
