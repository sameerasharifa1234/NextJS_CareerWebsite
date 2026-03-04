import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* About Us */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              About Us
            </h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-white transition">Our Story</Link></li>
              <li><Link href="#" className="hover:text-white transition">Team</Link></li>
              <li><Link href="#" className="hover:text-white transition">Partners</Link></li>
              <li><Link href="#" className="hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Programs
            </h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="hover:text-white transition">Open Source Products</Link></li>
              <li><Link href="/data" className="hover:text-white transition">Open Data</Link></li>
              <li><Link href="/education" className="hover:text-white transition">Education</Link></li>
              <li><Link href="/research" className="hover:text-white transition">Research</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Community
            </h3>
            <ul className="space-y-3">
              <li><Link href="/events" className="hover:text-white transition">Events</Link></li>
              <li><Link href="/career" className="hover:text-white transition">Career</Link></li>
              <li><Link href="#" className="hover:text-white transition">Contribute</Link></li>
              <li><Link href="#" className="hover:text-white transition">Get Involved</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Legal
            </h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition">Code of Conduct</Link></li>
              <li><Link href="#" className="hover:text-white transition">Licenses</Link></li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-12"></div>

        {/* Bottom Section */}
        <div className="text-center text-sm text-gray-500">
          © 2026 OpenCause Foundation. CC-BY-SA. All code licensed under MIT.
        </div>

      </div>
    </footer>
  );
}