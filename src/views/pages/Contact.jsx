"use client"

import { useState, useEffect } from "react"

export default function ContactUs() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  // Basic body scroll lock while any modal toasts might be shown in future
  useEffect(() => {
    if (!loading) return
    const original = document.body.style.cursor
    document.body.style.cursor = "progress"
    return () => {
      document.body.style.cursor = original
    }
  }, [loading])

  function validate(form) {
    const next = {}
    const name = form.get("name")?.toString().trim() || ""
    const email = form.get("email")?.toString().trim() || ""
    const phone = form.get("phone")?.toString().trim() || ""
    const query = form.get("query")?.toString().trim() || ""

    if (!name) next.name = "Please enter your name."
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email."
    if (!phone || phone.replace(/\D/g, "").length < 7) next.phone = "Enter a valid phone number."
    if (!query) next.query = "Tell us briefly about your query."

    return next
  }

  async function onSubmit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length) return

    try {
      setLoading(true)
      // Simulate sending. Replace with a route handler or integration later.
      await new Promise((r) => setTimeout(r, 900))
      setSubmitted(true)
      e.currentTarget.reset()
    } finally {
      setLoading(false)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section aria-labelledby="contact-heading" className="bg-white">
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:py-16">
        <header className="mb-8 text-center">
          <h2
            id="contact-heading"
            className="text-pretty text-3xl font-semibold tracking-tight text-[#0f2e5d] sm:text-4xl"
          >
            Contact Us
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
            Have a project in mind or a question about our services? Fill out the form and our team will reach out soon.
          </p>
        </header>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                aria-invalid={errors.name ? "true" : "false"}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none ring-0 focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
                placeholder="Jane Doe"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                aria-invalid={errors.email ? "true" : "false"}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none ring-0 focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
                placeholder="jane@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                aria-invalid={errors.phone ? "true" : "false"}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none ring-0 focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
                placeholder="+1 202 555 0147"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="query" className="block text-sm font-medium text-slate-700">
                Your Query
              </label>
              <textarea
                id="query"
                name="query"
                rows={5}
                required
                aria-invalid={errors.query ? "true" : "false"}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
                placeholder="Tell us about your idea, goals, timeline, and budget..."
              />
              {errors.query && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                  {errors.query}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              We’ll never share your information. By submitting, you agree to be contacted about your request.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-lg bg-[#0f2e5d] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#103067] disabled:opacity-70"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>

          {submitted && (
            <div
              className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800"
              role="status"
            >
              Thanks! Your message has been sent. Our team will reach out soon.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
