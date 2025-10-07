/*
  Differenz System-like homepage (UI/UX replica) in a single .jsx file.

  Notes:
  - Exact layout/sections/interactions replicated; branding, copy, and images are placeholders.
  - TailwindCSS v4 classes used; accessible semantics and responsive design.
  - Colors: primary sky (blue), neutrals (white/gray/black), accent orange. Total colors: 5.
*/

"use client"

import { useState,useEffect } from "react"
import Navbar from "./Navbar"
import IndustriesSection from "./IndustriesSection"
import AIMLSection from "./AiSection"

function Header() {
  const [open, setOpen] = useState(false)
  const nav = [
    { label: "Services", href: "#services" },
    { label: "Solutions", href: "#solutions" },
    { label: "Process", href: "#process" },
    { label: "Case Studies", href: "#cases" },
    { label: "Blog", href: "#blog" },
  ]
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-3 flex items-center justify-between rounded-xl bg-white/90 backdrop-blur border border-gray-200 px-4 py-2.5 shadow-sm">
          <a href="#" aria-label="Homepage" className="flex items-center gap-2">
            <img src="/images/brand-mark.jpg" alt="" className="h-8 w-8" />
            <span className="text-lg font-semibold tracking-tight">YourStudio</span>
          </a>

          <nav className="hidden md:flex items-center gap-6" aria-label="Main">
            {nav.map((n) => (
              <a key={n.label} href={n.href} className="text-sm text-gray-700 hover:text-gray-900">
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800"
            >
              Contact Us
            </a>
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md border border-gray-300 px-3 py-2 text-gray-700"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="md:hidden mx-auto max-w-6xl px-4">
          <div className="mt-2 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex flex-col gap-3">
              {nav.map((n) => (
                <a key={n.label} href={n.href} className="text-sm text-gray-700">
                  {n.label}
                </a>
              ))}
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

 function Hero() {
// words to rotate after "Innovative"
const words = ["AI Development Service", "App Development Service", "Web Development Service"]
const [index, setIndex] = useState(0)

useEffect(() => {
  const id = setInterval(() => {
    setIndex((i) => (i + 1) % words.length)
  }, 1000) // rotate every 500ms as requested
  return () => clearInterval(id)
}, [])

return (
  <section className="relative">
    {/* Background image placeholder */}
    <div
      className="absolute inset-0 -z-10 bg-center bg-cover"
      style={{ backgroundImage: "url('/modern-office-team.png')" }}
      role="img"
      aria-label="Office team working background"
    />
    {/* Navy overlay */}
    <div className="absolute inset-0 -z-10 bg-[#0f2e5d]/70" aria-hidden="true" />

    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-center text-3xl sm:text-5xl lg:text-6xl font-bold text-white text-balance">
        <span>Innovative </span>
        <span aria-live="polite" className="inline-block align-baseline">
          <span key={words[index]} className="inline-block text-cyan-300 animate-fade-slide">
            {words[index]}
          </span>
        </span>
      </h1>
      <p className="mt-4 sm:mt-6 text-center text-base sm:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
        We build powerful web and mobile solutions to help businesses thrive. Our fast, reliable, and scalable digital
        products drive growth and success.
      </p>

      {/* Stats row with frosted cards */}
      <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { value: "300+", lines: ["Projects Completed"] },
          { value: "150+", lines: ["Expert Team", "Members"] },
          { value: "12+", lines: ["Years Of", "Experience"] },
          { value: "100%", lines: ["Guaranteed", "Satisfaction"] },
        ].map((item) => (
          <div
            key={item.value}
            className="rounded-xl bg-white/15 backdrop-blur border border-white/30 px-6 py-6 sm:py-8 text-center text-white shadow-md"
          >
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">{item.value}</div>
            <div className="mt-2 text-base sm:text-lg font-medium">
              {item.lines.map((ln, idx) => (
                <span key={idx} className="block">
                  {ln}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)
}
  

// function Hero() {
//   return (
//     <section className="relative overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0">
//         <img src="/images/hero.jpg" alt="" className="h-full w-full object-cover" />
//         <div className="absolute inset-0 bg-slate-900/60" />
//       </div>

//       {/* Content */}
//       <div className="relative mx-auto max-w-6xl px-4 pt-28 md:pt-36 pb-20 md:pb-28 text-white">
//         <h1 className="text-pretty text-3xl md:text-5xl font-semibold">
//           Innovative app development that ships reliable digital products
//         </h1>
//         <p className="mt-4 max-w-2xl text-slate-100 leading-relaxed">
//           We design and build scalable web and mobile solutions that drive growth and deliver measurable outcomes.
//         </p>
//         <div className="mt-6 flex items-center gap-3">
//           <a
//             href="#contact"
//             className="inline-flex items-center justify-center rounded-md bg-sky-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-500"
//           >
//             Get a Quote
//           </a>
//           <a
//             href="#cases"
//             className="inline-flex items-center justify-center rounded-md border border-white/30 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
//           >
//             View Case Studies
//           </a>
//         </div>

//         {/* Overlay stats cards */}
//         <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
//           {[
//             { k: "300+", v: "Projects Completed" },
//             { k: "150+", v: "Team Members" },
//             { k: "12+", v: "Years of Experience" },
//             { k: "100%", v: "Client Satisfaction" },
//           ].map((s) => (
//             <div key={s.v} className="rounded-xl bg-white/95 text-slate-900 p-5 border border-white/50 shadow-sm">
//               <div className="text-2xl font-semibold">{s.k}</div>
//               <div className="text-sm text-gray-600 mt-1">{s.v}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

function LogoStrip() {
  const logos = new Array(6).fill(0).map((_, i) => i)
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center gap-6">
          {logos.map((i) => (
            <img
              key={i}
              src={`/generic-company-logo.png?height=36&width=120&query=client%20logo%20${i + 1}`}
              alt={`Client logo ${i + 1}`}
              className="mx-auto opacity-70"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const items = [
    {
      title: "Web Development",
      desc: "Custom, performant web apps built with modern stacks.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M4 5h16v14H4zM4 9h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Mobile Apps",
      desc: "iOS and Android apps with native feel and speed.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <rect x="7" y="3" width="10" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="17" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Custom Development",
      desc: "Bespoke solutions that integrate with your workflow.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M13 4l-2 16" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: "UI/UX Design",
      desc: "Human-centered design systems and prototypes.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <circle cx="12" cy="7" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M5 21a7 7 0 0114 0" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: "API & Integrations",
      desc: "Secure APIs and third‑party integrations that scale.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M8 12h8M12 8v8M4 12h2M18 12h2" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: "Cloud & DevOps",
      desc: "CI/CD, observability, and robust infrastructure.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M7 18h10a4 4 0 000-8 5 5 0 00-9.8 1" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
  ]
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold">Our Services</h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Whether web, mobile, or design, we deliver reliable solutions that improve conversion and performance.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <article
              key={it.title}
              className="rounded-xl border border-gray-200 bg-white p-6 hover:shadow-sm transition-shadow"
            >
              <div className="h-10 w-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
                {it.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{it.desc}</p>
              <a href="#contact" className="mt-4 inline-flex text-sm font-medium text-sky-700 hover:text-sky-800">
                Learn more →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Solutions() {
  return (
    <section id="solutions" className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold">Customized Software Solutions</h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            From concept to launch, we turn your ideas into dependable digital products. Our approach emphasizes
            scalability, maintainability, and measurable outcomes.
          </p>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    {
      n: "01",
      title: "Share Your Vision",
      desc: "We align on goals, constraints, and success metrics, then propose a plan.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky-700">
          <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      n: "02",
      title: "Collaborative Development",
      desc: "Frequent check-ins, feedback loops, and transparent progress.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky-700">
          <path d="M8 7h8v10H8z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M8 10h8" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      n: "03",
      title: "Fast & Reliable Delivery",
      desc: "We ship in iterations without compromising quality or stability.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky-700">
          <path d="M4 17h16M4 13h10M14 13l6-6" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      n: "04",
      title: "Continuous Support",
      desc: "Ongoing improvements, updates, and performance monitoring.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky-700">
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
  ]
  return (
    <section id="process" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <h3 className="text-xl md:text-2xl font-semibold">Our Development Process</h3>
        </div>

        <div className="mt-10 grid md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-lg bg-sky-50 flex items-center justify-center">{s.icon}</div>
                <span className="text-orange-600 font-semibold">{s.n}</span>
              </div>
              <h4 className="mt-4 text-base font-semibold">{s.title}</h4>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudies() {
  return (
    <section id="cases" className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">Case Studies That Showcase Our Expertise</h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            A selection of projects reflecting our proven methods and technical excellence.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1fr_420px] gap-8">
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Grow Curriculum</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              A modern platform supporting curriculum planning, attendance tracking, small groups, and dashboards.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-600">
              <li className="rounded bg-gray-100 px-2 py-1">Mobile app</li>
              <li className="rounded bg-gray-100 px-2 py-1">Admin portal</li>
              <li className="rounded bg-gray-100 px-2 py-1">Payments</li>
              <li className="rounded bg-gray-100 px-2 py-1">Analytics</li>
            </ul>
          </div>
          <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
            <img src="/images/case-study.jpg" alt="Case study preview" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="bg-sky-700" id="contact">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 text-center">
        <h2 className="text-white text-2xl md:text-3xl font-semibold text-balance">Ready to build something great?</h2>
        <p className="text-sky-100 mt-3 max-w-2xl mx-auto leading-relaxed">
          Tell us about your goals and we’ll propose a plan, timeline, and budget.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-sky-700 hover:bg-sky-50"
          >
            Start a Project
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-4 gap-10">
        <div>
          <a href="#" className="flex items-center gap-2" aria-label="Homepage">
            <img src="/images/brand-mark.jpg" alt="" className="h-7 w-7" />
            <span className="text-lg font-semibold text-white">YourStudio</span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            A digital product studio crafting reliable, high-quality experiences for web and mobile.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Company</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <a className="text-sm hover:text-white" href="#solutions">
                About
              </a>
            </li>
            <li>
              <a className="text-sm hover:text-white" href="#cases">
                Work
              </a>
            </li>
            <li>
              <a className="text-sm hover:text-white" href="#blog">
                Blog
              </a>
            </li>
            <li>
              <a className="text-sm hover:text-white" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Services</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <a className="text-sm hover:text-white" href="#services">
                Web Development
              </a>
            </li>
            <li>
              <a className="text-sm hover:text-white" href="#services">
                Mobile Apps
              </a>
            </li>
            <li>
              <a className="text-sm hover:text-white" href="#services">
                UI/UX Design
              </a>
            </li>
            <li>
              <a className="text-sm hover:text-white" href="#services">
                Cloud & DevOps
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-2">
            <li className="text-sm text-gray-400">hello@yourstudio.com</li>
            <li className="text-sm text-gray-400">+1 (555) 123‑4567</li>
            <li className="text-sm text-gray-400">San Francisco, CA</li>
          </ul>
          <a
            href="#"
            className="mt-4 inline-flex items-center justify-center rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800"
          >
            Get a Quote
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} YourStudio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-gray-400 hover:text-white">
              Privacy
            </a>
            <a href="#" className="text-xs text-gray-400 hover:text-white">
              Terms
            </a>
            <a href="#" className="text-xs text-gray-400 hover:text-white">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <main>
      {/* <Header /> */}
      <Navbar />
      <Hero />
      <LogoStrip />
      <Services />
      {/* <Solutions /> */}
      <Process />
      <IndustriesSection />
      {/* <CaseStudies /> */}
      <AIMLSection />
      <CTA />
      <Footer />
    </main>
  )
}
