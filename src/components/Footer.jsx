import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#154D88] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* School Info */}
          <div>
            <h3 className="text-sm font-medium mb-4 text-white">
              Siamsinpawlpi Residential School
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering students with quality education and holistic
              development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/academic"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  Academic
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-medium mb-4 text-white">
              Contact Information
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-300 text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>
                  {" "}
                  Siamsinpawlpi Residential School, Nghathal, Lamka,
                  Churachandpur, Manipur - 795006
                </span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300 text-sm">
                <Phone size={16} className="flex-shrink-0" />
                <span>+91 8837368736</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300 text-sm">
                <Mail size={16} className="flex-shrink-0" />
                <span>http://sspprs001@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} SSPP Residential School. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
