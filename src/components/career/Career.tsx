import { Heart, Briefcase, Ribbon, Users } from "lucide-react";
import Link from "next/link";

export default function CareersPage() {
  return (
    <main className="bg-[#f5f5f5]">

      {/* ================= HERO ================= */}
      <section className="pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-6">

          <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">
            Join Our Team
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Build Your <span className="text-red-600">Career</span> with Purpose
          </h1>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Join a mission-driven team creating open technology for social good.
            Work on meaningful projects while growing your skills.
          </p>

        </div>
      </section>

      {/* ================= WHY JOIN ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-12">
            Why Join OpenCause?
          </h2>

          <div className="grid md:grid-cols-4 gap-6 text-left">

            {[
              {
                icon: <Heart className="text-red-600" size={24} />,
                title: "Purpose-Driven",
                desc: "Work on projects that create real social and environmental impact.",
              },
              {
                icon: <Briefcase className="text-red-600" size={24} />,
                title: "Flexible Work",
                desc: "Remote-first culture with flexible hours and work arrangements.",
              },
              {
                icon: <Ribbon className="text-red-600" size={24} />,
                title: "Learn & Grow",
                desc: "Continuous learning opportunities and skill development support.",
              },
              {
                icon: <Users className="text-red-600" size={24} />,
                title: "Great Community",
                desc: "Collaborate with talented, passionate people from diverse backgrounds.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border rounded-xl p-6 shadow-sm"
              >
                <div className="mb-4">{item.icon}</div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= OPEN POSITIONS ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-12">
            Open Positions
          </h2>

          <div className="space-y-8">

            {[
              {
                title: "Open Source Developer",
                status: "Open",
                type: "Full-time · Remote",
                desc: "Build and maintain open-source software products that create social impact.",
                skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
              },
              {
                title: "Research Fellow",
                status: "Open",
                type: "Fellowship · Hybrid",
                desc: "Conduct research on technology applications in education and social development.",
                skills: ["Research Methods", "Data Analysis", "Technical Writing"],
              },
              {
                title: "Community Manager",
                status: "Open",
                type: "Part-time · Remote",
                desc: "Engage and grow our community of contributors, volunteers, and partners.",
                skills: ["Communication", "Event Management", "Community Building"],
              },
              {
                title: "Data Scientist",
                status: "Filled",
                type: "Contract · Remote",
                desc: "Analyze social impact data and develop insights for our programs.",
                skills: ["Python", "Machine Learning", "Data Visualization", "SQL"],
              },
            ].map((job, index) => (
              <div
                key={index}
                className="border rounded-xl p-6 flex flex-col md:flex-row md:justify-between md:items-start gap-6"
              >
                <div className="flex-1">

                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-lg">
                      {job.title}
                    </h3>

                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        job.status === "Open"
                          ? "bg-red-600 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {job.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-1">
                    {job.type}
                  </p>

                  <p className="text-gray-600 mt-4">
                    {job.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs border px-3 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>

                {job.status === "Open" && (
                  // <button className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition h-fit">
                  //   Apply Now
                  // </button>
                  <Link
  href="/contact"
  className="inline-block bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition h-fit"
>
  Apply Now
</Link>
                )}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= VOLUNTEER ================= */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-3xl font-bold">
            Volunteer Opportunities
          </h2>

          <p className="text-gray-600 mt-6">
            Not ready for a full-time commitment? Join us as a volunteer
            contributor and make an impact in your spare time.
          </p>
          <Link href="/contact">
          <button className="mt-8 border px-6 py-3 rounded-md hover:bg-gray-100 transition">
            Become a Volunteer
          </button>
          </Link>
        </div>
      </section>

    </main>
  );
}