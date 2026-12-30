import Link from "next/link"

const SERVICES = [
  {
    num: "01",
    title: "Design",
    accentBg: "bg-pink-400",
    titleColor: "text-[#0a0a0a]",
    cardBg: "bg-pink-400",
    shadow: "shadow-[6px_6px_0px_#000]",
    hoverShadow: "hover:shadow-[10px_10px_0px_#000]",
    ctaColor: "text-[#0a0a0a] hover:text-pink-800",
    dotColor: "bg-[#0a0a0a]/40",
    textColor: "text-[#0a0a0a]/80",
    items: [
      "Brand identity and visual systems",
      "UI and product design in Figma",
      "Email marketing design",
      "Social media graphics and fliers",
      "Product catalogue design",
    ],
    cta: { label: "See design work", href: "/#work" },
  },
  {
    num: "02",
    title: "Engineering",
    accentBg: "bg-teal-300",
    titleColor: "text-[#0a0a0a]",
    cardBg: "bg-teal-300",
    shadow: "shadow-[6px_6px_0px_#000]",
    hoverShadow: "hover:shadow-[10px_10px_0px_#000]",
    ctaColor: "text-[#0a0a0a] hover:text-teal-800",
    dotColor: "bg-[#0a0a0a]/40",
    textColor: "text-[#0a0a0a]/80",
    items: [
      "Full-stack apps with Next.js and React",
      "WordPress and WooCommerce builds",
      "SaaS product development",
      "Landing pages built to convert",
      "API integrations and automation",
    ],
    cta: { label: "See live products", href: "/#work" },
  },
  {
    num: "03",
    title: "Cybersecurity",
    accentBg: "bg-purple-300",
    titleColor: "text-[#0a0a0a]",
    cardBg: "bg-purple-300",
    shadow: "shadow-[6px_6px_0px_#000]",
    hoverShadow: "hover:shadow-[10px_10px_0px_#000]",
    ctaColor: "text-[#0a0a0a] hover:text-purple-800",
    dotColor: "bg-[#0a0a0a]/40",
    textColor: "text-[#0a0a0a]/80",
    items: [
      "GRC frameworks and policy writing",
      "Penetration testing and ethical hacking",
      "Vulnerability scanning and reporting",
      "Incident response planning",
      "Security awareness training",
    ],
    cta: { label: "See cybersecurity page", href: "/cybersecurity" },
  },
]

export default function ServicesSection() {
  return (
    <section className="bg-[#fafafa] dark:bg-[#0a0a0a] py-20 px-4 sm:px-6 border-b border-black/10 dark:border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-black uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-3">What I do</p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0a0a0a] dark:text-white leading-tight">
            Three disciplines.<br className="hidden sm:block" />
            <span className="text-gray-400"> One person.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              className={`${s.cardBg} rounded-2xl border-2 border-black p-6 ${s.shadow} ${s.hoverShadow} hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all duration-200 flex flex-col`}
              style={{ rotate: i === 0 ? "-0.5deg" : i === 2 ? "0.5deg" : "0deg" }}
            >
              {/* Number badge */}
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-black/10 border border-black/20 mb-5 self-start">
                <span className="text-sm font-black tabular-nums text-[#0a0a0a]">{s.num}</span>
              </div>

              <h3 className={`text-2xl font-black mb-5 ${s.titleColor}`}>{s.title}</h3>

              <ul className="space-y-2.5 mb-6 flex-1">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.dotColor}`} />
                    <span className={`text-sm leading-snug font-medium ${s.textColor}`}>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={s.cta.href}
                className={`text-xs font-black uppercase tracking-widest ${s.ctaColor} transition-colors flex items-center gap-1.5 mt-auto`}
              >
                {s.cta.label} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
