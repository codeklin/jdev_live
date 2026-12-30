import React from "react"
import Link from "next/link"
import { FaXTwitter, FaSquareWhatsapp } from "react-icons/fa6"
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai"

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 px-4 sm:px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <p className="text-2xl font-black text-white mb-2">{"<J/Dev>"}</p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Designer, developer, and cybersecurity instructor. Building end-to-end digital products from Lagos, Nigeria.
            </p>
            {/* Availability status */}
            <div className="flex items-center gap-2 mt-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              <span className="text-xs font-bold text-teal-400">Available for new projects</span>
            </div>
            <p className="text-[11px] text-gray-600 mt-1.5">Usually replies within 24 hours</p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Navigation</p>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Work", href: "/#work" },
                { label: "Cybersecurity", href: "/cybersecurity" },
                { label: "Writing", href: "/portfolio" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-semibold text-gray-400 hover:text-white transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Get in touch</p>
            <div className="space-y-3">
              <a href="mailto:igbalayeolajide@gmail.com" className="text-sm text-gray-400 hover:text-white transition-colors block">
                igbalayeolajide@gmail.com
              </a>
              <a href="https://wa.me/2347031098097" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors block">
                WhatsApp: +234 703 109 8097
              </a>
              <p className="text-xs text-gray-600">Lagos, Nigeria · Remote worldwide</p>
            </div>
            <div className="flex items-center gap-4 mt-5">
              <a href="https://www.linkedin.com/in/olajide-igbalaye/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <AiOutlineLinkedin size={22} className="text-gray-500 hover:text-[#0d9488] transition-colors" />
              </a>
              <a href="https://github.com/codeklin" target="_blank" rel="noreferrer" aria-label="GitHub">
                <AiOutlineGithub size={22} className="text-gray-500 hover:text-[#0d9488] transition-colors" />
              </a>
              <a href="https://x.com/JideLence" target="_blank" rel="noreferrer" aria-label="X / Twitter">
                <FaXTwitter size={20} className="text-gray-500 hover:text-[#0d9488] transition-colors" />
              </a>
              <a href="https://wa.me/2347031098097" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <FaSquareWhatsapp size={22} className="text-gray-500 hover:text-[#0d9488] transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© 2026 Olajide Igbalaye. All rights reserved.</p>
          <div className="flex flex-wrap gap-2">
            {["Full-time Remote", "Contract", "Freelance"].map((tag) => (
              <span key={tag} className="px-2.5 py-1 bg-white/5 text-gray-500 text-[10px] font-bold uppercase tracking-widest rounded-lg">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
