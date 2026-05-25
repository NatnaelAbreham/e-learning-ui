import { useState } from "react";

const Header = () => {
  const [showFlash, setShowFlash] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">

      {/* Flash Message */}
      {showFlash && (
        <div
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-center py-2 text-xs md:text-sm font-semibold cursor-pointer relative"
          onClick={() => setShowFlash(false)}
        >
          🔥 LIMITED TIME OFFER: Get 20% off on all courses! Enroll Today
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm">✕</span>
        </div>
      )}

      {/* Main Header */}
      <div className="container-custom">

        <div className="flex items-center justify-between py-4">

          {/* Logo */}
          <div className="flex items-center gap-1 text-xl md:text-2xl font-bold">
            <span className="text-primary">Techvibz</span>
            <span className="text-gray-900">Academy</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700">

            <a className="hover:text-primary transition" href="#">Contact</a>
            <a className="hover:text-primary transition" href="#">Support</a>

            <a
              href="#"
              className="px-4 py-2 rounded-full bg-gray-900 text-white hover:bg-black transition"
            >
              For Business
            </a>

            <a className="hover:text-primary transition" href="#">Career</a>
            <a className="hover:text-primary transition" href="#">Internships</a>

            <a
              href="#"
              className="px-4 py-2 rounded-full bg-primary text-white hover:opacity-90 transition"
            >
              Login / Signup
            </a>

            <a
              href="#"
              className="px-4 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition"
            >
              Request Call
            </a>
          </nav>

          {/* Mobile Button */}
          <button
            className="lg:hidden text-2xl text-gray-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Secondary Nav (Desktop only) */}
        <div className="hidden lg:flex items-center justify-between border-t border-gray-100 py-3 text-sm text-gray-600">

          <div className="flex gap-6 font-medium">
            <a className="hover:text-primary" href="#">Courses</a>
            <a className="hover:text-primary" href="#">Practice</a>
            <a className="hover:text-primary" href="#">About</a>
            <a className="hover:text-primary" href="#">Blog</a>
          </div>

          <div className="flex items-center gap-6 text-xs md:text-sm">

            <span className="flex items-center gap-2">
              📞 +91 6363685336
            </span>

            <span className="flex items-center gap-2">
              ✉️ learn@techvibzacademy.com
            </span>

            <span className="text-green-600 text-xl">🟢</span>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-3 border-t border-gray-100">

            <div className="grid gap-3 text-sm text-gray-700">

              <a href="#" className="hover:text-primary">Contact</a>
              <a href="#" className="hover:text-primary">Support</a>
              <a href="#" className="hover:text-primary">Career Support</a>
              <a href="#" className="hover:text-primary">Internships</a>

              <div className="h-px bg-gray-100 my-2" />

              <a href="#" className="hover:text-primary">Courses</a>
              <a href="#" className="hover:text-primary">Practice Questions</a>
              <a href="#" className="hover:text-primary">About Us</a>
              <a href="#" className="hover:text-primary">Blog</a>

              <div className="h-px bg-gray-100 my-2" />

              <a className="px-4 py-2 bg-primary text-white rounded-full text-center" href="#">
                Login / Signup
              </a>

              <a className="px-4 py-2 border border-primary text-primary rounded-full text-center" href="#">
                Request Call Back
              </a>

            </div>

            {/* Mobile Contact */}
            <div className="pt-4 text-sm text-gray-600 space-y-2">
              <p>📞 +91 6363685336</p>
              <p>✉️ learn@techvibzacademy.com</p>
              <p className="text-green-600">WhatsApp Available</p>
            </div>

          </div>
        )}

      </div>
    </header>
  );
};

export default Header;