"use client"

const STATS = [
  { value: "50+", label: "Live products shipped" },
  { value: "200+", label: "Students trained" },
  { value: "5+", label: "Years building" },
  { value: "UK · US · NG", label: "Clients served" },
]

const MARQUEE_ITEMS = [
  "Next.js", "TypeScript", "Tailwind CSS", "WordPress",
  "Email Flows", "GRC", "Penetration Testing", "Figma",
  "Supabase", "SEO", "React", "Ethical Hacking",
  "Next.js", "TypeScript", "Tailwind CSS", "WordPress",
  "Email Flows", "GRC", "Penetration Testing", "Figma",
]

export default function SocialProofStrip() {
  return (
    <section className="bg-[#0a0a0a] border-t border-b border-white/10 overflow-hidden">
      {/* Stats row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 sm:divide-x sm:divide-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="text-center sm:px-8">
              <p className="text-3xl sm:text-4xl font-black text-white">{s.value}</p>
              <p className="text-xs text-gray-500 mt-1 font-semibold uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling tech strip */}
      <div className="border-t border-white/10 py-3 relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-6 animate-marquee whitespace-nowrap">
          {MARQUEE_ITEMS.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-600 flex-shrink-0">
              <span className="w-1 h-1 rounded-full bg-teal-500" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
