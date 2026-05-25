const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & About */}
          <div>
            <div className="text-2xl font-bold mb-3">
              <span className="text-primary">Techvibz</span>
              <span className="text-white">Academy</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">Industry-recognized certifications & training for career success.</p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <i className="fab fa-linkedin text-sm"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <i className="fab fa-facebook-f text-sm"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <i className="fab fa-instagram text-sm"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Other Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition">Corporate Trainings</a></li>
              <li><a href="#" className="hover:text-primary transition">Staffing & Recruitment</a></li>
              <li><a href="#" className="hover:text-primary transition">HR Solutions</a></li>
              <li><a href="#" className="hover:text-primary transition">Hire From Us</a></li>
              <li><a href="#" className="hover:text-primary transition">Join As Trainer</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <i className="fas fa-envelope text-primary mt-1"></i>
                <span>learn@techvibzacademy.com</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-phone-alt text-primary"></i>
                <span>+91 6363685336</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fab fa-whatsapp text-green-500"></i>
                <span>WhatsApp</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <p className="text-sm font-semibold text-white">For Corporate Trainings</p>
              <p className="text-sm">hello@techvibz.com</p>
              <p className="text-sm">+91 9880480468</p>
            </div>
          </div>
        </div>

        {/* Browse Courses Section */}
        <div className="border-t border-gray-800 pt-6 mb-6">
          <h4 className="text-white font-semibold mb-3 text-center">Browse Courses</h4>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="text-gray-400">Artificial Intelligence</span>
            <span className="text-gray-400">Microsoft</span>
            <span className="text-gray-400">SAP</span>
            <span className="text-gray-400">Leadership</span>
            <span className="text-gray-400">Data Science</span>
            <span className="text-gray-400">Cybersecurity</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {currentYear} Techvibz Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;