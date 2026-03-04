import { FileText, Database, BookOpen } from "lucide-react";

export default function ResearchPage() {
  return (
    <main className="bg-[#f5f5f5]">

      {/* ================= HERO ================= */}
      <section className="pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-5xl font-bold">
            Research & <span className="text-red-600">Innovation</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Advancing open knowledge through rigorous research, collaborative
            studies, and freely available frameworks for social impact technology.
          </p>
        </div>
      </section>

      {/* ================= RESEARCH FOCUS ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold">
            Research <span className="text-red-600">Focus Areas</span>
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Our research bridges academic rigor with real-world application,
            ensuring findings directly benefit communities.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-16 text-left">
            {[
              {
                title: "AI Ethics & Fairness",
                desc: "Developing frameworks for responsible AI deployment in social programs, addressing bias, and ensuring algorithmic transparency.",
              },
              {
                title: "IoT for Sustainability",
                desc: "Research on low-power sensors, edge computing, and distributed networks for environmental monitoring in resource-constrained settings.",
              },
              {
                title: "Open Robotics",
                desc: "Advancing affordable, accessible robotics designs for agriculture, disaster response, and assistive technologies.",
              },
              {
                title: "Civic Data Systems",
                desc: "Building open data standards, impact measurement frameworks, and tools for transparent governance and accountability.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border rounded-xl p-8 shadow-sm"
              >
                <h3 className="text-lg font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= PUBLICATIONS ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold">
            Publications & <span className="text-red-600">Reports</span>
          </h2>

          <p className="text-gray-600 mt-4">
            All our research is openly published and freely accessible under
            Creative Commons licenses.
          </p>

          <div className="space-y-6 mt-16 text-left">
            {[
              {
                title: "Measuring Social Impact with Open Data: A Framework",
                meta: "OpenCause Research Team · 2024",
                tag: "Whitepaper",
              },
              {
                title: "Low-Cost IoT Sensors for Rural Water Quality Monitoring",
                meta: "A. Kumar, S. Patel, et al. · 2024",
                tag: "Research Paper",
              },
              {
                title: "Ethical Considerations in AI for Nonprofit Applications",
                meta: "OpenCause Foundation & Partners · 2023",
                tag: "Report",
              },
            ].map((pub, index) => (
              <div
                key={index}
                className="border rounded-xl p-6 flex justify-between items-center"
              >
                <div className="flex gap-4 items-start">
                  <FileText className="text-red-600 mt-1" size={20} />

                  <div>
                    <h4 className="font-semibold">{pub.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {pub.meta}
                    </p>

                    <span className="inline-block mt-3 text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full">
                      {pub.tag}
                    </span>
                  </div>
                </div>

                <button className="border px-4 py-2 rounded-md text-sm hover:bg-gray-100 transition">
                  Download
                </button>
              </div>
            ))}
          </div>

          {/* <button className="mt-12 border px-6 py-3 rounded-md text-sm hover:bg-gray-100 transition">
            View All Publications
          </button> */}
          <a
  href="https://github.com/opencause/research"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-12 border px-6 py-3 rounded-md text-sm hover:bg-gray-100 transition"
>
  View All Publications
</a>

        </div>
      </section>

      {/* ================= OPEN DATASETS ================= */}
      <section className="py-24 text-center">
        <div className="max-w-5xl mx-auto px-6">

          <Database className="mx-auto text-red-600" size={40} />

          <h2 className="text-4xl font-bold mt-6">
            Open <span className="text-red-600">Datasets</span>
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Access and contribute to our collection of anonymized,
            ethical datasets for social impact research.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { value: "15+", label: "Public Datasets" },
              { value: "500K+", label: "Data Points" },
              { value: "CC BY 4.0", label: "Open License" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white border rounded-xl p-8 shadow-sm"
              >
                <div className="text-3xl font-bold text-red-600">
                  {stat.value}
                </div>
                <div className="text-gray-600 mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CONTRIBUTE ================= */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">

          <BookOpen className="mx-auto text-red-600" size={40} />

          <h2 className="text-4xl font-bold mt-6">
            Contribute to <span className="text-red-600">Research</span>
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            We welcome research collaborations, guest contributions, and peer
            review from academic and industry partners. Submit your findings
            or propose joint studies.
          </p>
                <a
  href="https://github.com/opencause/research"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-12 border bg-red-600 text-white px-8 py-3 rounded-md text-sm hover:bg-red-700 transition"
>
  Submit Research Proposal
</a>


        </div>
      </section>

    </main>
  );
}

