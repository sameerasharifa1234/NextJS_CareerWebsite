import { Download, Github, Linkedin, Twitter, Mail} from "lucide-react";
import Link from "next/link";
export default function OpenDataPage() {
  return (
    <main className="bg-[#f5f5f5]">

      {/* ================= HERO ================= */}
      <section className="pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">
            Open Data
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Open <span className="text-red-600">Data</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Access and contribute to our collection of open datasets that support
            research, innovation, and evidence-based decision making in the social sector.
          </p>
        </div>
      </section>

      {/* ================= DATASET GRID ================= */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          {[
            {
              title: "Indian NGO Directory",
              updated: "Jan 2025",
              desc: "Comprehensive database of registered nonprofits across India with their focus areas and impact metrics.",
              formats: ["CSV", "JSON", "API"],
              meta: "15K records",
              license: "CC BY 4.0",
            },
            {
              title: "Educational Resources Index",
              updated: "Dec 2024",
              desc: "Curated collection of open educational resources categorized by subject and learning level.",
              formats: ["CSV", "JSON"],
              meta: "25K resources",
              license: "CC BY 4.0",
            },
            {
              title: "Social Impact Metrics",
              updated: "Nov 2024",
              desc: "Standardized metrics and indicators for measuring social and environmental impact.",
              formats: ["JSON", "API"],
              meta: "500+ metrics",
              license: "CC0 1.0",
            },
            {
              title: "Open Skills Framework",
              updated: "Oct 2024",
              desc: "Taxonomy of skills and competencies for social sector professionals and volunteers.",
              formats: ["CSV", "JSON", "RDF"],
              meta: "2K skills",
              license: "CC BY 4.0",
            },
          ].map((item, index) => (
            <div key={index} className="bg-white border rounded-xl p-6 shadow-sm relative">

              <span className="absolute top-4 right-4 text-xs bg-red-600 text-white px-3 py-1 rounded-full">
                {item.license}
              </span>

              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500 mb-4">
                Updated: {item.updated}
              </p>

              <p className="text-gray-600 mb-6">{item.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {item.formats.map((format) => (
                  <span key={format} className="text-xs border px-2 py-1 rounded-md">
                    {format}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">{item.meta}</span>
              </div>

              <button className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition flex items-center justify-center gap-2">
                <Download size={16} />
                Download Dataset
              </button>
            </div>
          ))}

        </div>
      </section>

      {/* ================= DATA USAGE GUIDELINES ================= */}
      <section className="py-20 text-center">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-12">
            Data Usage Guidelines
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Attribution",
                text: "Give appropriate credit when using our datasets in your work or publications.",
              },
              {
                title: "Share Alike",
                text: "If you modify or build upon our data, share your contributions openly.",
              },
              {
                title: "Report Issues",
                text: "Help us improve data quality by reporting errors or suggesting updates.",
              },
            ].map((item, index) => (
              <div key={index} className="bg-white border rounded-xl p-6 shadow-sm">
                <h4 className="font-semibold mb-3">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CONTRIBUTE ================= */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-6">
            Contribute Your Data
          </h2>

          <p className="text-gray-600 mb-8">
            Have a dataset that could benefit the community? Share it with us.
          </p>

          {/* <button className="bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 transition">
            Submit Dataset
          </button> */}

<Link
  href="/contact"
  className="inline-block bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 transition"
>
  Submit Dataset
</Link>
        </div>
      </section>

    </main>
  );
}