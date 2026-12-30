import Link from "next/link"

const SERVICES = [
  {
    num: "01",
    title: "Design",
    color: "text-pink-400",
    numBg: "bg-pink-500/15",
    blob: "from-pink-500/20 via-rose-400/5 to-transparent",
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
    color: "text-teal-400",
    numBg: "bg-teal-500/15",
    blob: "from-teal-500/20 via-cyan-400/5 to-transparent",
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
    color: "text-purple-400",
    numBg: "bg-purple-500/15",
    blob: "from-purple-500/20 via-violet-400/5 to-transparent",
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
    <section className="bg-[#0a0a0a] py-20 px-4 sm:px-6 border-b border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-black uppercase tracking-widest text-teal-400 mb-3">What I do</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
            Three disciplines.<br className="hidden sm:block" />
            <span className="text-gray-400"> One person.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <div key={s.num} className="relative overflow-hidden rounded-2xl p-6 group">
              <div className={`absolute inset-0 bg-gradient-to-br ${s.blob}`} aria-hidden="true" />
              <div className="absolute inset-0 bg-[#0a0a0a]/70" aria-hidden="true" />

              <div className="relative">
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${s.numBg} mb-5`}>
                  <span className={`text-sm font-black tabular-nums ${s.color}`}>{s.num}</span>
                </div>
                <h3 className={`text-2xl font-black mb-5 ${s.color}`}>{s.title}</h3>
                <ul className="space-y-2.5 mb-6">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 bg-current ${s.color}`} />
                      <span className="text-sm text-gray-300 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.cta.href}
                  className={`text-xs font-black uppercase tracking-widest ${s.color} hover:text-white transition-colors flex items-center gap-1.5`}
                >
                  {s.cta.label}
                  <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
