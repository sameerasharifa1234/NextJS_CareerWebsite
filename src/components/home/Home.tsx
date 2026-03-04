"use client";

import { ArrowRight, Brain, Code, Cpu, Bot, Eye, Leaf, Mail } from "lucide-react";
import { Code2, Users, Sparkles, Heart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-[#f5f5f5] text-gray-800">
      "use client";

    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#f5f5f5]">

      {/* Soft Radial Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.06),transparent_60%)]" />

      {/* Floating Globe - Top Right */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-16 right-16 opacity-20 text-9xl"
      >
        🌍
      </motion.div>

      {/* Floating Globe - Bottom Left */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-16 left-16 opacity-20 text-8xl"
      >
        🌍
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-sm text-gray-600 mb-6 tracking-wide bg-white px-6 py-2 rounded-full shadow-sm"
      >
        ✦ Open Source · Ethical · Impactful
      </motion.p>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-7xl font-bold text-black leading-tight"
      >
        Building an Open World with
      </motion.h1>

      {/* Gradient Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-6xl md:text-7xl font-bold mt-4 bg-linear-to-r from-red-600 to-orange-500 bg-clip-text text-transparent"
      >
        Ed Tech Art Love
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="text-gray-600 text-lg max-w-3xl mt-8 leading-relaxed"
      >
        OpenCause Foundation creates open-source software, data, and educational
        resources that empower communities through technology, research, and
        creative collaboration.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex gap-6 mt-10"
      >
        <Link
          href="/events"
          className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-3 rounded-md hover:bg-red-700 transition transform hover:scale-105 shadow-md"
        >
          Explore Events <ArrowRight size={18} />
        </Link>

        <Link
          href="/products"
          className="inline-block bg-white border border-gray-300 text-gray-800 px-8 py-3 rounded-md hover:bg-gray-100 transition transform hover:scale-105 shadow-sm"
        >
          View Products
        </Link>
      </motion.div>
    </section>

      {/* ================= WHAT WE BUILD ================= */}
    <section className="bg-[#f5f5f5] py-24 px-6 text-gray-800">
      <div className="max-w-6xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6">
            About OpenCause Foundation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We believe in building an open world through Education, Technology,
            Art, and Love. Our mission is to create and share open-source
            solutions that empower communities and drive positive change.
          </p>
        </div>

        {/* ================= VALUES GRID ================= */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          
          {/* Open Source First */}
          <div className="flex gap-5">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
              <Code2 size={22} />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">
                Open Source First
              </h4>
              <p className="text-gray-600">
                Everything we build is open source. From software to educational
                content, we believe in transparency and community collaboration.
              </p>
            </div>
          </div>

          {/* Community Driven */}
          <div className="flex gap-5">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
              <Users size={22} />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">
                Community Driven
              </h4>
              <p className="text-gray-600">
                We're powered by contributors, volunteers, and supporters who
                share our vision of an open and accessible world.
              </p>
            </div>
          </div>

          {/* Innovation Focus */}
          <div className="flex gap-5">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
              <Sparkles size={22} />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">
                Innovation Focus
              </h4>
              <p className="text-gray-600">
                We invest in research and development to create cutting-edge
                solutions that address real-world challenges.
              </p>
            </div>
          </div>

          {/* Impact Oriented */}
          <div className="flex gap-5">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
              <Heart size={22} />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">
                Impact Oriented
              </h4>
              <p className="text-gray-600">
                Every project we undertake aims to create meaningful, lasting
                impact in education, technology, art, and social good.
              </p>
            </div>
          </div>

        </div>

        {/* ================= SUSTAINABLE SECTION ================= */}
        <div className="bg-white border rounded-2xl p-10 shadow-sm">
          <h3 className="text-3xl font-bold mb-6">
            Sustainable by Design
          </h3>

          <p className="text-gray-600 mb-6">
            OpenCause Foundation operates on a sustainable model that ensures
            long-term impact without compromising our open-source values. We
            generate revenue through:
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex gap-3">
              <span className="text-red-600 mt-1">•</span>
              <p>
                <strong>Implementation Support:</strong> Helping organizations
                deploy and customize our open-source solutions
              </p>
            </li>

            <li className="flex gap-3">
              <span className="text-red-600 mt-1">•</span>
              <p>
                <strong>Training Programs:</strong> Professional development and
                certification programs for individuals and teams
              </p>
            </li>

            <li className="flex gap-3">
              <span className="text-red-600 mt-1">•</span>
              <p>
                <strong>R&D Partnerships:</strong> Collaborative research
                projects with academic institutions and organizations
              </p>
            </li>

            <li className="flex gap-3">
              <span className="text-red-600 mt-1">•</span>
              <p>
                <strong>Community Donations:</strong> Support from individuals
                and organizations who believe in our mission
              </p>
            </li>
          </ul>

          <p className="font-semibold">
            100% of our earnings are reinvested into creating more open-source
            tools, educational content, and community programs. We maintain
            complete financial transparency and operate with community
            governance.
          </p>
        </div>

      </div>
    </section>

      {/* ================= WHAT WE BUILD ================= */}
      <section className="py-20 px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            What We <span className="text-red-600">Build</span>
          </h2>
          <p className="text-gray-600 mt-3">
            Cutting-edge open-source technologies solving real-world challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[
            { icon: Brain, title: "AI & Data Intelligence" },
            { icon: Code, title: "Software & Digital Platforms" },
            { icon: Cpu, title: "IoT & Hardware Systems" },
            { icon: Bot, title: "Robotics & Automation" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-xl border hover:shadow-lg">
              <item.icon className="text-red-600 mb-4" size={28} />
              <h4 className="font-semibold text-lg">{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="py-20 px-6 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Featured <span className="text-red-600">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "CommonsLMS-AI",
            "AquaSense IoT",
            "ImpactLens",
            "RoboFarm Assist",
            "DataHub ESG",
            "CivicVoice AI",
          ].map((project, i) => (
            <div key={i} className="border p-6 rounded-xl hover:shadow-lg">
              <h4 className="font-semibold text-lg mb-2">{project}</h4>
              <p className="text-gray-600 text-sm">
                Open-source project making real-world impact.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY OPEN SOURCE ================= */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">
          Why <span className="text-red-600">Open Source</span> Matters
        </h2>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {[
            { icon: Eye, title: "Transparent" },
            { icon: Users, title: "Accessible" },
            { icon: Leaf, title: "Sustainable" },
          ].map((item, i) => (
            <div key={i}>
              <item.icon className="mx-auto text-red-600 mb-4" size={32} />
              <h4 className="font-semibold text-lg">{item.title}</h4>
              <p className="text-gray-600 text-sm mt-2">
                Open collaboration ensures growth and shared innovation.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section className="py-24 px-6 bg-white text-center">
        <Mail className="mx-auto text-red-600 mb-6" size={40} />
        <h2 className="text-4xl font-bold mb-4">
          Stay Updated on Our <span className="text-red-600">Impact Journey</span>
        </h2>
        <p className="text-gray-600 mb-8">
          Get monthly updates on new projects and stories.
        </p>

        <div className="flex justify-center gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            className="border px-4 py-3 rounded-lg w-full"
          />
          <button className="bg-red-600 text-white px-6 rounded-lg hover:bg-red-700">
            Subscribe
          </button>
        </div>
      </section>

    </div>
  );
}