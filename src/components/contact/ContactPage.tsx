import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import ContactInfoCard from "../layout/ContactInfoCard";

export default function ContactPage() {
  return (
    <div className="bg-[#f5f5f5] min-h-screen">

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl font-bold">
          Get in <span className="text-red-600">Touch</span>
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-lg">
          Have a project idea, partnership opportunity, or question?
          We'd love to hear from you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-10">
        
        {/* Left Info Column */}
        <div className="space-y-6">
          <ContactInfoCard
            icon={<Mail size={24} />}
            title="Email Us"
          >
            hello@opencause.org
          </ContactInfoCard>

          <ContactInfoCard
            icon={<MapPin size={24} />}
            title="Visit Us"
          >
            123 Innovation Street <br />
            Tech Hub, Bangalore 560001 <br />
            India
          </ContactInfoCard>

          <ContactInfoCard
            icon={<Phone size={24} />}
            title="Call Us"
          >
            +91 12345 67890
          </ContactInfoCard>
        </div>

        {/* Right Form */}
        <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">
            Send us a Message
          </h2>

          <form className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Organization
                </label>
                <input
                  type="text"
                  placeholder="Company or NGO (optional)"
                  className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Email *
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Category *
              </label>
              <select className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500">
                <option>Select a category</option>
                <option>General Inquiry</option>
                <option>Partnership</option>
                <option>Technical Support</option>
                <option>CSR Collaboration</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Message *
              </label>
              <textarea
                rows={5}
                placeholder="Tell us about your inquiry..."
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition"
            >
              Send Message
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              By submitting this form, you agree to our privacy policy.
              We'll respond within 2–3 business days.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
