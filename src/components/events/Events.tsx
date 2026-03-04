import { Calendar, MapPin, Users } from "lucide-react";
import Link from "next/link";

export default function EventsPage() {
  return (
    <main className="bg-[#f5f5f5]">

      {/* ================= HERO ================= */}
      <section className="pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-6">

          <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">
            Community Events
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Connect & <span className="text-red-600">Collaborate</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Join our meetups, workshops, and hackathons to connect with
            like-minded individuals and build impactful solutions together.
          </p>

        </div>
      </section>

      {/* ================= UPCOMING EVENTS ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">

          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold">Upcoming Events</h2>
            <button className="border px-4 py-2 rounded-md text-sm hover:bg-gray-100 transition">
              Submit Event
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {[
              {
                type: "Meetup",
                status: "Open",
                title: "OpenCause Meetup - Bangalore",
                date: "25 Jan 2025 · 10:00 AM - 1:00 PM",
                location: "To Be Announced, Bangalore",
                attendees: "50+ expected",
                desc: "Monthly community meetup to discuss open source projects and collaboration opportunities.",
              },
              {
                type: "Workshop",
                status: "Open",
                title: "Tech for Good Workshop",
                date: "15 Feb 2025 · 2:00 PM - 5:00 PM",
                location: "TBD, Mumbai",
                attendees: "30 expected",
                desc: "Hands-on workshop on building technology solutions for social challenges.",
              },
              {
                type: "Hackathon",
                status: "Registration Opens Soon",
                title: "OpenData Hackathon",
                date: "10 Mar 2025 · 9:00 AM - 6:00 PM",
                location: "Tech Hub Delhi, Delhi",
                attendees: "100+ expected",
                desc: "48-hour hackathon to build solutions using open data for social impact.",
              },
              {
                type: "Conference",
                status: "Call for Papers Open",
                title: "Research Symposium 2025",
                date: "20 Apr 2025 · Full Day",
                location: "Online + Bangalore, Hybrid",
                attendees: "200+ expected",
                desc: "Annual symposium showcasing research in Ed Tech, Art, and Social Innovation.",
              },
            ].map((event, index) => (
              <div
                key={index}
                className="bg-white border rounded-xl p-6 shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs bg-red-600 text-white px-3 py-1 rounded-full">
                    {event.type}
                  </span>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      event.status === "Open"
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {event.status}
                  </span>
                </div>

                <h3 className="font-semibold text-lg mb-3">
                  {event.title}
                </h3>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={14} />
                    {event.attendees}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-6">
                  {event.desc}
                </p>

                {event.status === "Open" && (
                  <Link href="/contact">
                  <button className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition">
                    Register Now
                  </button>
                  </Link>
                )}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= PAST EVENTS ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-10">
            Past Events
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                title: "OpenCause Annual Meet 2024",
                date: "Dec 2024",
                location: "Bangalore",
                attendees: "150+",
              },
              {
                title: "Open Source Bootcamp",
                date: "Nov 2024",
                location: "Online",
                attendees: "80+",
              },
              {
                title: "Community Hack Day",
                date: "Oct 2024",
                location: "Mumbai",
                attendees: "60+",
              },
            ].map((event, index) => (
              <div
                key={index}
                className="border rounded-xl p-6"
              >
                <h4 className="font-semibold mb-2">
                  {event.title}
                </h4>

                <p className="text-sm text-gray-500 mb-4">
                  {event.date}
                </p>

                <div className="flex justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    {event.attendees}
                  </div>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= HOST EVENT ================= */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-3xl font-bold">
            Host an Event
          </h2>

          <p className="text-gray-600 mt-6">
            Organize a meetup or workshop in your city. We'll help you
            with resources and promotion.
          </p>
          <Link href="/contact">
          <button className="mt-8 bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 transition">
            Get Started
          </button>
          </Link>

        </div>
      </section>

    </main>
  );
}