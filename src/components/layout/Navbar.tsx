"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/home" },
    { name: "Products", path: "/products" },
    { name: "Data", path: "/data" },
    { name: "Education", path: "/education" },
    { name: "Research", path: "/research" },
    { name: "Career", path: "/career" },
    { name: "Events", path: "/events" },
    { name: "About", path: "/about" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Left - Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black text-white rounded-md flex items-center justify-center font-bold">
            OC
          </div>
          <span className="text-xl font-semibold">OpenCause</span>
        </div>

        {/* Center - Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.path;

            return (
              <Link
                key={item.name}
                href={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition 
                  ${
                    isActive
                      ? "bg-red-100 text-red-600"
                      : "text-gray-600 hover:text-black"
                  }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

       {/* Right - GitHub + Button */}
<div className="flex items-center gap-6">
  <a
    href="https://github.com/opencause"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-600 hover:text-black transition"
  >
    <Github className="w-5 h-5 cursor-pointer" />
  </a>

  <a
    href="https://opencause-nexus.lovable.app/get-involved"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition">
      Contribute
    </button>
  </a>
</div>
      </div>
    </header>
  );
}