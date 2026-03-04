import { Target, Eye, Heart, Users, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-[#f5f5f5]">

      {/* ================= HERO ================= */}
      <section className="pt-24 pb-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-5xl font-bold">
            About <span className="text-red-600">OpenCause</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-relaxed">
            We're a Section 8 nonprofit democratizing technology for sustainable
            social impact through open-source innovation.
          </p>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          {/* Mission */}
          <div className="bg-white border rounded-xl p-10 shadow-sm">
            <Target className="text-red-600 mb-6" size={32} />
            <h2 className="text-2xl font-semibold mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To democratize technology for sustainable social impact by
              building open-source tools that empower communities, train
              changemakers, and bridge the gap between innovation and inclusion.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white border rounded-xl p-10 shadow-sm">
            <Eye className="text-gray-400 mb-6" size={32} />
            <h2 className="text-2xl font-semibold mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              A world where open technology bridges the gap between innovation
              and inclusion—where anyone can access, learn, and contribute to
              solutions that create lasting positive change.
            </p>
          </div>

        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold">
            Our Core <span className="text-red-600">Values</span>
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            These principles guide every decision we make and every project we build.
          </p>

          <div className="grid md:grid-cols-4 gap-8 mt-16 text-left">

            {[
              {
                icon: <Eye className="text-red-600" size={28} />,
                title: "Open",
                desc: "We believe in transparent development, open-source code, and shared knowledge for collective progress.",
              },
              {
                icon: <Heart className="text-red-600" size={28} />,
                title: "Ethical",
                desc: "Technology should serve humanity responsibly, respecting privacy, inclusivity, and environmental sustainability.",
              },
              {
                icon: <Users className="text-red-600" size={28} />,
                title: "Inclusive",
                desc: "Our tools and programs are designed to be accessible to all, regardless of technical background or resources.",
              },
              {
                icon: <ShieldCheck className="text-red-600" size={28} />,
                title: "Impactful",
                desc: "We measure success by real-world outcomes—lives improved, communities empowered, environments protected.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="border rounded-xl p-8 shadow-sm"
              >
                <div className="mb-6 bg-red-50 w-12 h-12 flex items-center justify-center rounded-lg">
                  {value.icon}
                </div>
                <h4 className="font-semibold text-lg mb-3">
                  {value.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center">
            Our <span className="text-red-600">Story</span>
          </h2>

          <div className="mt-12 text-gray-600 leading-relaxed space-y-6">
            <p>
              OpenCause Foundation was born from a simple observation:
              cutting-edge technology often remains locked behind commercial
              barriers, inaccessible to the communities that need it most.
            </p>

            <p>
              We saw nonprofits struggling with outdated tools, rural communities
              lacking access to IoT solutions, and talented youth unable to break
              into tech careers focused on social good. We knew there had to be a
              better way.
            </p>

            <p>
              Today, we're building that better way—one open-source project,
              one trained fellow, one partnership at a time. Our team of engineers,
              researchers, and social innovators works alongside NGOs, CSR teams,
              and local communities to co-create solutions that actually work.
            </p>

            <p className="font-semibold text-black">
              We believe the future of technology is open, collaborative, and
              built for everyone—not just those who can afford it.
            </p>
          </div>

        </div>
      </section>

      {/* ================= COMMUNITY ================= */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">

          <Users className="mx-auto text-red-600" size={40} />

          <h2 className="text-4xl font-bold mt-6">
            Built by <span className="text-red-600">Community</span>
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            OpenCause is powered by a diverse team of technologists,
            social workers, researchers, and volunteers from around the world—
            united by a shared vision of technology that serves the common good.
          </p>

        </div>
      </section>

    </main>
  );
}