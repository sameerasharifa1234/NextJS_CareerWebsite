import { GraduationCap, Video, BookOpen, FileText } from "lucide-react";
import Link from "next/link";

export default function LearnPage() {
  return (
    <main className="bg-[#f5f5f5]">

      {/* ================= HERO ================= */}
      <section className="pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-6">

          <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">
            Educational Materials
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Learn & <span className="text-red-600">Grow</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Free, open educational resources designed to build skills in
            technology, research, and social innovation.
          </p>

        </div>
      </section>

      {/* ================= COURSES GRID ================= */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          {[
            {
              title: "Introduction to Open Source",
              level: "Beginner",
              subtitle: "Course",
              desc: "Complete beginner-friendly course on contributing to open source projects.",
              tags: ["Video", "Text", "Exercises"],
              duration: "4 weeks",
            },
            {
              title: "Data Science for Social Good",
              level: "Intermediate",
              subtitle: "Workshop Series",
              desc: "Learn to apply data science techniques to solve social and environmental challenges.",
              tags: ["Video", "Code Labs"],
              duration: "6 weeks",
            },
            {
              title: "Building Community Tech",
              level: "All Levels",
              subtitle: "Guide",
              desc: "Comprehensive guide to creating technology solutions for community needs.",
              tags: ["Text", "Case Studies"],
              duration: "Self-paced",
            },
            {
              title: "Research Methodology for Impact",
              level: "Advanced",
              subtitle: "Course",
              desc: "Methods and frameworks for conducting research in the social sector.",
              tags: ["Video", "Readings", "Projects"],
              duration: "8 weeks",
            },
          ].map((course, index) => (
            <div
              key={index}
              className="bg-white border rounded-xl p-6 shadow-sm relative"
            >

              {/* Level Badge */}
              <span className="absolute top-4 right-4 text-xs bg-red-600 text-white px-3 py-1 rounded-full">
                {course.level}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 bg-red-100 flex items-center justify-center rounded-lg mb-4">
                <GraduationCap className="text-red-600" size={20} />
              </div>

              <h3 className="text-lg font-semibold">{course.title}</h3>
              <p className="text-sm text-gray-500 mb-4">
                {course.subtitle}
              </p>

              <p className="text-gray-600 mb-6">{course.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs border px-2 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">
                  {course.duration}
                </span>
              </div>

              <button className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition">
                Start Learning
              </button>
            </div>
          ))}

        </div>
      </section>

      {/* ================= WHY OUR MATERIALS ================= */}
      <section className="py-20 text-center">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-12">
            Why Our Materials?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                title: "100% Free",
                text: "All our educational content is freely available under open licenses.",
              },
              {
                title: "Practical Focus",
                text: "Learn by doing with hands-on projects and real-world case studies.",
              },
              {
                title: "Community Support",
                text: "Join our learning community for mentorship and peer collaboration.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border rounded-xl p-6 shadow-sm"
              >
                <h4 className="font-semibold mb-3">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {item.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= WANT TO TEACH ================= */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-6">
            Want to Teach?
          </h2>

          <p className="text-gray-600 mb-8">
            Share your expertise by creating educational content for our community.
          </p>
          <Link href="/contact">
          <button className="bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 transition">
            Become an Instructor
          </button>
          </Link>

        </div>
      </section>

    </main>
  );
}