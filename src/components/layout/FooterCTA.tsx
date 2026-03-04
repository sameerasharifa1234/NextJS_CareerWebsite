"use client"
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import SubscribeModal from "./SubcribeModal";
import { useState } from "react";

export default function FooterCTA() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <section className="bg-[#f5f5f5] py-16 border-t">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Newsletter</h3>

            <p className="text-gray-600 mb-6">
              Monthly digest of the latest updates about open source projects,
              events, and educational programs. Subscribe to stay connected.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => setOpenModal(true)}
                className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition"
              >
                Subscribe
              </button>

              <button className="border px-6 py-3 rounded-md hover:bg-gray-100 transition">
                RSS Feed
              </button>
            </div>
          </div>

          {/* Get in Touch */}
          <div className="md:border-l md:pl-12">
            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>

            <p className="text-gray-600 mb-6">
              Write to us at{" "}
              <span className="text-red-600 font-medium">
                hello@opencause.org
              </span>
            </p>

            <div className="flex gap-6 text-gray-600">
              <Github size={20} className="cursor-pointer hover:text-black transition" />
              <Linkedin size={20} className="cursor-pointer hover:text-black transition" />
              <Twitter size={20} className="cursor-pointer hover:text-black transition" />
              <Mail size={20} className="cursor-pointer hover:text-black transition" />
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <SubscribeModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}