"use client";

import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-indigo-400 mb-4">EstateHub</h2>
          <p className="text-slate-400 leading-relaxed">
            Your trusted platform for buying, selling, and renting real estate.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-3 text-slate-400">
            <li>
              <Link href="/search" className="hover:text-indigo-400 transition">
                Search Properties
              </Link>
            </li>
            <li>
              <Link href="/list-property" className="hover:text-indigo-400 transition">
                List Property
              </Link>
            </li>
            <li>
              <Link href="/become-agent" className="hover:text-indigo-400 transition">
                Become Agent
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-indigo-400 transition">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
          <ul className="space-y-3 text-slate-400">
            <li>
              <a href="#about" className="hover:text-indigo-400 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-indigo-400 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-indigo-400 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" className="hover:text-indigo-400 transition">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Connect</h3>
          <div className="flex gap-4 mb-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 bg-slate-800 hover:bg-indigo-600 rounded-full flex items-center justify-center transition"
            >
              f
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="w-10 h-10 bg-slate-800 hover:bg-indigo-600 rounded-full flex items-center justify-center transition"
            >
              𝕏
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 bg-slate-800 hover:bg-indigo-600 rounded-full flex items-center justify-center transition"
            >
              📷
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 bg-slate-800 hover:bg-indigo-600 rounded-full flex items-center justify-center transition"
            >
              in
            </a>
          </div>
          <p className="text-slate-400 text-sm">
            📧 support@estatehub.com
            <br />
            📞 +91-800-123-4567
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 border-t border-slate-800 mt-12 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} EstateHub. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Made with ❤️ for real estate lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
