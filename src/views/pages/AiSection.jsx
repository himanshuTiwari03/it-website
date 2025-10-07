export default function AIMLSection() {
    const services = [
      {
        title: "Face Recognition System",
        desc: "Real‑time face detection, liveness checks, and identity matching for secure onboarding and attendance.",
      },
      {
        title: "Voice Assistants & Chatbots",
        desc: "Multilingual assistants powered by NLP for support, lead qualification, and internal knowledge access.",
      },
      {
        title: "Recommendation Systems",
        desc: "Personalized products and content using collaborative, content‑based, and hybrid ranking models.",
      },
      {
        title: "Predictive Analytics & Forecasting",
        desc: "Time‑series and tabular ML to predict demand, churn, lifetime value, and operational KPIs.",
      },
      {
        title: "Computer Vision & OCR",
        desc: "Object detection, quality inspection, and document OCR for automation across images and video.",
      },
      {
        title: "Natural Language Processing (NLP)",
        desc: "Summarization, sentiment, classification, entity extraction, and semantic search for your text data.",
      },
      {
        title: "Speech‑to‑Text & Text‑to‑Speech",
        desc: "Accurate transcription, diarization, and neural TTS for IVR, meetings, and accessibility.",
      },
      {
        title: "Anomaly & Fraud Detection",
        desc: "Spot unusual patterns in payments, user behavior, and operations using supervised and unsupervised ML.",
      },
      {
        title: "RAG & Document Q&A",
        desc: "Chat with your data via embeddings, vector search, and secure retrieval for policies, SOPs, and wikis.",
      },
      {
        title: "MLOps & Model Monitoring",
        desc: "Pipelines, CI/CD, drift detection, and observability to keep models reliable in production.",
      },
    ]
  
    // New content derived from provided references
    const chatbotForCustomers = [
      "Smart search and personalization for relevant product discovery.",
      "24/7 instant support across text, voice, and image search.",
      "Faster checkout that reduces abandonment and speeds up transactions.",
    ]
    const chatbotForOwners = [
      "Automated inventory and sales tracking without complex dashboards.",
      "AI‑driven insights for revenue trends, refunds, and pricing updates.",
      "Reduced support cost with automated Q&A and case deflection.",
    ]
  
    const ttiUseCases = [
      "Marketing & advertising: generate campaign visuals and creatives.",
      "Product & design: concept imagery and design variations on demand.",
      "Gaming & entertainment: characters, environments, and concept art.",
    ]
    const ttcUseCases = [
      "Blogs & knowledge: AI‑generated structured, well‑formatted drafts.",
      "Data summaries: concise, high‑precision insights from long content.",
      "Social content: auto‑generated captions, hashtags, and variations.",
    ]
  
    const industrySolutions = [
      {
        title: "eCommerce & Retail",
        desc: "Personalized shopping, fraud detection, inventory optimization, and demand forecasting.",
      },
      {
        title: "Fintech",
        desc: "Fraud detection, risk assessment, and automated trading with model governance.",
      },
      {
        title: "Real Estate",
        desc: "Valuation models, market trend analysis, and virtual assistants for insights.",
      },
      {
        title: "Automotive & Smart Mobility",
        desc: "Autonomous capabilities, fleet management, and predictive maintenance.",
      },
      {
        title: "Entertainment & Media",
        desc: "AI‑generated content creation, video analytics, and audience insights.",
      },
      {
        title: "Pet Industry",
        desc: "Breed detection, health tracking, and lost‑pet matching using vision.",
      },
      {
        title: "Education & Learning",
        desc: "Adaptive learning paths and intelligent recommendations for students.",
      },
      {
        title: "AI Consultancy",
        desc: "Advisory services to plan, implement, and scale AI solutions effectively.",
      },
      {
        title: "Logistics & Supply Chain",
        desc: "Route optimization, demand forecasting, and supply chain automation.",
      },
    ]
  
    return (
      <section aria-labelledby="aiml-heading" className="w-full bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <header className="mx-auto max-w-3xl text-center">
            <h2
              id="aiml-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 text-balance"
            >
              AI/ML Solutions We Deliver
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded bg-sky-500" aria-hidden="true" />
            <p className="mt-5 text-slate-700 leading-relaxed">
              Artificial Intelligence helps teams work smarter and faster. From automating repetitive tasks to uncovering
              insights hidden in your data, AI boosts productivity, increases accuracy, and unlocks new customer
              experiences. Whether you need a conversational assistant, computer‑vision pipeline, or predictive engine, we
              design, implement, and operate AI systems aligned to measurable outcomes and strong data‑security practices.
            </p>
          </header>
  
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <article
                key={i}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  {/* accent icon */}
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 ring-1 ring-sky-100">
                    <span className="h-3 w-3 rounded-sm bg-gradient-to-tr from-sky-500 to-cyan-400" />
                  </span>
                  <h3 className="font-medium text-slate-900">{s.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </article>
            ))}
          </div>
  
          <div className="mt-12 flex items-center justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500"
            >
              Schedule a Free AI Consultation
            </a>
          </div>
  
          {/* New detailed sections */}
          <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* <div>
              <h3 className="text-2xl font-semibold text-slate-900">AI Chatbot Advantage for E‑commerce</h3>
              <p className="mt-2 text-slate-700">
                Modern e‑commerce assistants improve customer experience and reduce operational load.
              </p>
  
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h4 className="font-medium text-slate-900">For Customers</h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                    {chatbotForCustomers.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h4 className="font-medium text-slate-900">For Business Owners</h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                    {chatbotForOwners.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
  
              <p className="mt-4 text-xs text-slate-500">
                Note: Industry reports project AI chatbots to handle the vast majority of routine e‑commerce interactions.
              </p>
            </div> */}
  
            <div className="flex items-center">
              {/* <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6h50orWq30QFBSVCCDHe8sfwLvAIgB.png"
                alt="Overview of e‑commerce chatbots, text‑to‑image, and content automation"
                className="w-full rounded-xl border border-slate-200"
                loading="lazy"
              /> */}
            </div>
          </div>
  
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h4 className="text-lg font-medium text-slate-900">AI‑Powered Text‑to‑Image Generation</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {ttiUseCases.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate-600">
                Provide a clear prompt and constraints; AI returns production‑ready images in seconds.
              </p>
            </article>
  
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h4 className="text-lg font-medium text-slate-900">AI‑Generated Content (Text‑to‑Content Automation)</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {ttcUseCases.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate-600">
                Save time while maintaining consistency and brand voice using reviewable AI drafts.
              </p>
            </article>
          </div>
  
          {/* Industry-Specific AI Solutions */}
          <div className="mt-20">
            <h3 className="text-2xl font-semibold text-slate-900 text-center">Industry‑Specific AI Solutions</h3>
            <p className="mx-auto mt-2 max-w-3xl text-center text-slate-700">
              We tailor AI applications to your domain to ensure scalability, compliance, and measurable ROI.
            </p>
            <div className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {industrySolutions.map((item, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-sky-50 ring-1 ring-sky-100">
                    <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" />
                  </div>
                  <h4 className="font-medium text-slate-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
  
            <div className="mt-10">
              {/* <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pG0SYzbjaxFOLYiL96pe48i1zqEhuv.png"
                alt="Examples of AI solutions across industries"
                className="w-full rounded-xl border border-slate-200"
                loading="lazy"
              /> */}
            </div>
          </div>
        </div>
      </section>
    )
  }
  