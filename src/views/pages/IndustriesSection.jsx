"use client"

export default function IndustriesSection() {
  const items = [
    "Automotive",
    "Banking & Finance (FinTech)",
    "Construction",
    "Education",
    "Entertainment",
    "Healthcare",
    "Real Estate",
    "Retail",
    "Telecommunications",
    "Transportation & Logistics",
    "Hospitality",
    "Travel & Tourism",
  ]

  const images = [
    "/Automotive.png",
    "/Banking-and-Finance.png",
    "/Construction.png",
    "/Education.png",
    "/Entertainment.png",
    "/Healthcare.png",
    "/Real-and-Estate.png",
    "/Retail.png",
    "/Telecommunications.png",
    "/Transportation-and-Logistics.png",
    "/Hospitality.png",
    "/Travel-and-Tourism.png"
  ]

  return (
    <section aria-labelledby="industries-title" className="bg-sky-50 py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <header className="text-center">
          <h2 id="industries-title" className="text-2xl md:text-3xl font-semibold text-[#0f2e5d] text-balance">
            Industries We Serve
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded bg-cyan-400" aria-hidden="true" />
          <p className="mt-3 text-slate-600">Helping industries grow with smart digital solutions.</p>
        </header>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((title,index) => (
            <article
              key={title}
              className="group rounded-md border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="h-16 w-16 mx-auto mb-3">
                <img
                  src={images[index]}
                  alt={`${title} icon`}
                  className="h-16 w-16 object-contain"
                />
              </div>
              <h3 className="text-center text-sm font-medium text-slate-700">{title}</h3>
              <div
                aria-hidden="true"
                className="mt-4 h-1 w-full rounded bg-cyan-400 opacity-0 group-hover:opacity-100 transition"
              />
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center rounded-md bg-[#0f2e5d] px-5 py-3 text-white font-semibold hover:bg-[#0e2a55] transition"
          >
            Discuss About Your Project Now!
          </a>
        </div>
      </div>
    </section>
  )
}
