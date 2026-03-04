"use client";

import { useRouter } from "next/navigation";
import {
  MessageSquare,
  Heart,
  BarChart3,
  ClipboardList,
  Sprout,
  TreePine,
  Stethoscope,
  GraduationCap,
  Users,
  Globe,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Mail,
} from "lucide-react";
import { navigate } from "next/dist/client/components/segment-cache/navigation";
// import navigate from "navigate";


function ProductCard({
  icon,
  title,
  category,
  description,
  tags,
}: any) {
  return (
    <div className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition relative">
      <span className="absolute top-5 right-5 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
        Active
      </span>

      <div className="w-12 h-12 flex items-center justify-center bg-red-100 text-red-600 rounded-lg mb-4">
        {icon}
      </div>

      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-500 mb-3">{category}</p>

      <p className="text-gray-600 text-sm mb-4">{description}</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {tags.map((tag: string, i: number) => (
          <span
            key={i}
            className="text-xs px-3 py-1 bg-gray-100 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700 flex items-center gap-2">
          <Github size={14} /> View Code
        </button>
        <button className="border px-4 py-2 rounded-md text-sm flex items-center gap-1 hover:bg-gray-100">
          Demo <ExternalLink size={14} />
        </button>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const products = [
    {
      icon: <MessageSquare size={22} />,
      title: "WhatsApp-Based AI Chatbot & LMIS",
      category: "Healthcare & Education",
      description:
        "AI chatbot and Learning Management System for training frontline health workers with multilingual support and analytics.",
      tags: ["WhatsApp API", "AI/NLP", "React", "Node.js"],
    },
    {
      icon: <Heart size={22} />,
      title: "CoDA Center Management System",
      category: "Counselling & Digital Access",
      description:
        "Comprehensive system for managing counseling and digital centers with session logging and beneficiary tracking.",
      tags: ["React", "PostgreSQL", "Node.js"],
    },
    {
      icon: <BarChart3 size={22} />,
      title: "CSR Project Monitoring Dashboard",
      category: "Impact Analytics",
      description:
        "Centralized platform for tracking CSR projects with KPI monitoring and geo-tagged visualization.",
      tags: ["React", "PostgreSQL", "Power BI"],
    },
    {
      icon: <ClipboardList size={22} />,
      title: "Data Collection & Field Survey App",
      category: "Field Operations",
      description:
        "Mobile-first data collection platform with offline capability and GPS tagging.",
      tags: ["React Native", "PostgreSQL", "Metabase"],
    },
    {
      icon: <Sprout size={22} />,
      title: "Farmer & Land Data Collection System",
      category: "Agriculture & Carbon Farming",
      description:
        "GPS-based land mapping system with crop tracking and carbon credit integration.",
      tags: ["React", "GPS API", "PostgreSQL"],
    },
    {
      icon: <TreePine size={22} />,
      title: "Tree Plantation & Survival Tracker",
      category: "Environmental",
      description:
        "Geo-tagged plantation monitoring system with survival analytics and district-level insights.",
      tags: ["React", "GPS API", "Analytics"],
    },
    {
      icon: <Stethoscope size={22} />,
      title: "Health Camp & Beneficiary Management",
      category: "Healthcare",
      description:
        "Medical camp management system with patient registration, doctor assignment, and follow-ups.",
      tags: ["React", "PostgreSQL", "Node.js"],
    },
    {
      icon: <GraduationCap size={22} />,
      title: "Skill Development & Training Portal",
      category: "Capacity Building",
      description:
        "Vocational training platform with LMS integration and certification management.",
      tags: ["React", "LMS", "PostgreSQL"],
    },
    {
      icon: <Users size={22} />,
      title: "Volunteer & NGO Partner Management",
      category: "Partner Coordination",
      description:
        "System for managing volunteers and NGO partners with impact documentation.",
      tags: ["React", "PostgreSQL", "Analytics"],
    },
    {
      icon: <Globe size={22} />,
      title: "OpenCause Platform",
      category: "Digital Public Goods",
      description:
        "Open-source CSR tech ecosystem with APIs and AI-driven insights for sustainable impact.",
      tags: ["Node.js", "AI/ML", "Open APIs"],
    },
  ];
  const router = useRouter();

  return (
    <div className="bg-[#f5f5f5]">

      {/* Hero */}
      <section className="text-center py-20 px-6">
        <span className="bg-gray-200 text-sm px-4 py-1 rounded-full">
          Open Source Software
        </span>

        <h1 className="text-5xl font-bold mt-6">
          Our <span className="text-red-600">Products</span>
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mt-4">
          Building open-source software that empowers communities, organizations,
          and individuals to create positive social impact.
        </p>
      </section>

      {/* Products Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </section>

      {/* Contribute */}
      <section className="text-center py-20 bg-white">
        <h2 className="text-3xl font-bold mb-4">Want to Contribute?</h2>
        <p className="text-gray-600 mb-8">
          All our products are open source and welcome contributions from the community.
        </p>
        <div className="flex justify-center gap-4">
          {/* <button className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700">
            View on GitHub
          </button> */}
          <a
  href="https://github.com/opencause"
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700">
    View on GitHub
  </button>
</a>
 <button
      onClick={() => router.push("/contact")}
      className="border px-6 py-3 rounded-md hover:bg-gray-100"
    >
      Get in Touch
    </button>
        </div>
      </section>
    </div>
  );
}