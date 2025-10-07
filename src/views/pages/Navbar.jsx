

// export default function Navbar() {
//     const navItems = [
//         {
//           label: "Services",
//           href: "#",
//           hasDropdown: true,
//           items: [
//             { label: "Mobile App Development", href: "#" },
//             { label: "Web App Development", href: "#" },
//             { label: "UI/UX Design", href: "#" },
//             { label: "QA & Testing", href: "#" },
//           ],
//         },
//         { label: "Solutions", href: "#", hasDropdown: true },
//         { label: "Industries", href: "#", hasDropdown: true },
//         { label: "Technologies", href: "#", hasDropdown: false },
//         { label: "Company", href: "#", hasDropdown: true },
//         { label: "Blog", href: "#" },
//       ]
//       return (
//         <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6">
//             <div className="flex h-16 items-center justify-between">
//               {/* Left: Logo + AI badge */}
//               <div className="flex items-center gap-3">
//                 <a href="/" className="flex items-center gap-2" aria-label="Home">
//                   {/* Placeholder to avoid copyrighted assets */}
//                   <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f2e5d] text-white font-bold">
//                     D
//                   </span>
//                   <span className="hidden sm:flex flex-col leading-tight">
//                     <span className="text-slate-900 font-semibold">Portfolio</span>
//                     <span className="text-slate-500 text-xs"></span>
//                   </span>
//                 </a>
    
//                 {/* AI badge with RGB square loader */}
//                 <span
//                   aria-label="AI"
//                   className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-cyan-300 px-2 py-1 text-xs font-semibold text-[#0f2e5d]"
//                 >
//                   <span className="rgb-loader" aria-hidden="true" />
//                   AI
//                 </span>
//               </div>
    
//               {/* Center: Primary nav with hover dropdown on Services */}
//               <nav className="hidden lg:block">
//                 <ul className="flex items-center gap-6">
//                   {navItems.map((item) => (
//                     <li key={item.label} className="relative group">
//                       <a
//                         href={item.href}
//                         className="text-[15px] font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1"
//                       >
//                         {item.label}
//                         {item.hasDropdown ? (
//                           <svg
//                             className="h-4 w-4 text-slate-500 transition-transform group-hover:rotate-180"
//                             viewBox="0 0 20 20"
//                             fill="currentColor"
//                             aria-hidden="true"
//                           >
//                             <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
//                           </svg>
//                         ) : null}
//                       </a>
    
//                       {/* Dropdown (only rendered when items exist) */}
//                       {item.items && (
//                         <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white shadow-xl p-2 opacity-0 translate-y-1 pointer-events-none transition group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
//                           <ul className="py-1">
//                             {item.items.map((sub) => (
//                               <li key={sub.label}>
//                                 <a
//                                   href={sub.href}
//                                   className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
//                                 >
//                                   {sub.label}
//                                 </a>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       )}
//                     </li>
//                   ))}
//                 </ul>
//               </nav>
    
//               {/* Right: CTA + phone */}
//               <div className="flex items-center gap-4">
//                 <a
//                   href="#contact"
//                   className="hidden sm:inline-flex rounded-md bg-[#0f2e5d] px-4 py-2 text-white font-semibold shadow-sm hover:opacity-95"
//                 >
//                   Contact Us
//                 </a>
//                 <a
//                   href="tel:+12132971885"
//                   className="hidden md:inline-flex items-center gap-2 text-[#0f2e5d] font-semibold"
//                 >
//                   <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="1.8"
//                       d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-2.1a1.5 1.5 0 00-1.233-1.478l-3.27-.654a1.5 1.5 0 00-1.58.694l-.84 1.4a.75.75 0 01-.82.343 12.035 12.035 0 01-7.04-7.04.75.75 0 01.343-.82l1.4-.84a1.5 1.5 0 00.694-1.58l-.654-3.27A1.5 1.5 0 006.6 2.25H4.5A2.25 2.25 0 002.25 4.5v2.25z"
//                     />
//                   </svg>
//                   +1 (213) 297-1885
//                 </a>
    
//                 {/* Mobile menu trigger (placeholder) */}
//                 <button
//                   type="button"
//                   aria-label="Open menu"
//                   className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200"
//                 >
//                   <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
//                     <path strokeLinecap="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </header>
//       )
// }

"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"



export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const [mounted, setMounted] = useState(false)
  const navItems = [
    {
      label: "Services",
      href: "#",
      hasDropdown: true,
      items: [
        { label: "Mobile App Development", href: "#" },
        { label: "Web App Development", href: "#" },
        { label: "UI/UX Design", href: "#" },
        { label: "QA & Testing", href: "#" },
      ],
    },
    { label: "Solutions", href: "#", hasDropdown: true },
    { label: "Industries", href: "#", hasDropdown: true },
    { label: "Technologies", href: "#", hasDropdown: false },
    { label: "Company", href: "#", hasDropdown: true },
    { label: "Blog", href: "#" },
  ]
  
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    const original = document.body.style.overflow
    if (open) document.body.style.overflow = "hidden"
    else document.body.style.overflow = original || ""
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = original
    }
  }, [open])

  const Drawer = (
    <div
      className={`lg:hidden fixed inset-0 z-[60] transition ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      aria-hidden={!open}
    >
      {/* overlay */}
      <button aria-label="Close menu" className="absolute inset-0 bg-slate-900/50" onClick={() => setOpen(false)} />
      {/* panel - full width, solid white background */}
      <div
        role="dialog"
        aria-modal="true"
        className={`absolute right-0 top-0 h-full w-full max-w-none bg-white border-l border-slate-200 shadow-xl overflow-y-auto transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <a href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0f2e5d] text-white font-bold">
              D
            </span>
            <span className="text-sm font-semibold text-slate-900">InfintixAi</span>
          </a>
          <button
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeWidth="2" d="M6 6l12 12M18 6l-12 12" />
            </svg>
          </button>
        </div>

        {/* menu items */}
        <nav className="p-2">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const hasChildren = Array.isArray(item.items) && item.items.length > 0
              const isExpanded = expanded === item.label
              return (
                <li key={item.label}>
                  <div className="flex items-center justify-between">
                    <a
                      href={item.href}
                      className="block px-3 py-3 text-[15px] font-medium text-slate-800 hover:bg-slate-50 rounded-md flex-1"
                      onClick={() => {
                        const hasChildren = Array.isArray(item.items) && item.items.length > 0
                        if (!hasChildren) setOpen(false)
                      }}
                    >
                      {item.label}
                    </a>
                    {hasChildren && (
                      <button
                        aria-label="Expand submenu"
                        aria-expanded={isExpanded}
                        onClick={() => setExpanded(isExpanded ? null : item.label)}
                        className="mx-2 inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200"
                      >
                        <svg
                          className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
                        </svg>
                      </button>
                    )}
                  </div>
                  {hasChildren && (
                    <ul
                      className={`mt-1 overflow-hidden transition-all duration-300 ${
                        isExpanded ? "max-h-96 opacity-100 py-1" : "max-h-0 opacity-0 py-0"
                      }`}
                    >
                      {item.items.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            onClick={() => setOpen(false)}
                            className="block px-6 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md"
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-4 border-t border-slate-200 pt-4 space-y-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="w-full inline-flex justify-center rounded-md bg-[#0f2e5d] px-4 py-2 text-white font-semibold shadow-sm hover:opacity-95"
            >
              Contact Us
            </a>
            <a href="tel:+12132971885" className="block text-center font-semibold text-[#0f2e5d]">
              +1 (213) 297-1885
            </a>
          </div>
        </nav>
      </div>
    </div>
  )

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Logo + AI badge */}
            <div className="flex items-center gap-3">
              <a href="/" className="flex items-center gap-2" aria-label="Home">
                {/* <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0f2e5d] text-white font-bold">
                  D
                </span> */}
                <img src="/logo1.png" alt="" width={180} height={100}/>
                <span className="hidden sm:flex flex-col leading-tight">
                  {/* <span className="text-slate-900 font-semibold">InfintixAi</span> */}
                  {/* <span className="text-slate-500 text-xs">We make a difference.</span> */}
                </span>
              </a>

              {/* AI badge with RGB square loader */}
              <span
                aria-label="AI"
                className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-cyan-300 px-2 py-1 text-xs font-semibold text-[#0f2e5d]"
              >
                <span className="rgb-loader" aria-hidden="true" />
                AI
              </span>
            </div>

            {/* Center: Primary nav with hover dropdown on Services */}
            <nav className="hidden lg:block">
              <ul className="flex items-center gap-6">
                {navItems.map((item) => (
                  <li key={item.label} className="relative group">
                    <a
                      href={item.href}
                      className="text-[15px] font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1"
                    >
                      {item.label}
                      {item.hasDropdown ? (
                        <svg
                          className="h-4 w-4 text-slate-500 transition-transform group-hover:rotate-180"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
                        </svg>
                      ) : null}
                    </a>

                    {/* Dropdown (only rendered when items exist) */}
                    {item.items && (
                      <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white shadow-xl p-2 opacity-0 translate-y-1 pointer-events-none transition group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
                        <ul className="py-1">
                          {item.items.map((sub) => (
                            <li key={sub.label}>
                              <a
                                href={sub.href}
                                className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                              >
                                {sub.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: CTA + phone + mobile trigger */}
            <div className="flex items-center gap-4">
              <a
                href="#contact"
                className="hidden sm:inline-flex rounded-md bg-[#0f2e5d] px-4 py-2 text-white font-semibold shadow-sm hover:opacity-95"
              >
                Contact Us
              </a>
              <a
                href="tel:+12132971885"
                className="hidden md:inline-flex items-center gap-2 text-[#0f2e5d] font-semibold"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-2.1a1.5 1.5 0 00-1.233-1.478l-3.27-.654a1.5 1.5 0 00-1.58.694l-.84 1.4a.75.75 0 01-.82.343 12.035 12.035 0 01-7.04-7.04.75.75 0 01.343-.82l1.4-.84a1.5 1.5 0 00.694-1.58l-.654-3.27A1.5 1.5 0 006.6 2.25H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                +1 (213) 297-1885
              </a>

              {/* Mobile menu trigger */}
              <button
                type="button"
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {mounted ? createPortal(Drawer, document.body) : null}
    </>
  )
}

