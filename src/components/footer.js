import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-200 pt-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-700">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-sky-400 mb-4">Nepal Property Hub</h2>
                    <p className="text-sm leading-relaxed">
                        Your trusted partner for property buying, selling, and renting across Nepal. Simplifying real estate for everyone.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-sky-300 mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-sm ">
                        <li><Link to="/" className="hover:text-sky-400">Home</Link></li>
                        <li><Link to="/about" className="hover:text-sky-400">About</Link></li>
                        <li><Link to="/properties" className="hover:text-sky-400">Properties</Link></li>
                        <li><Link to="/agents" className="hover:text-sky-400">Agents</Link></li>
                        <li><Link to="/contact" className="hover:text-sky-400">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold text-sky-300 mb-3">Contact Us</h3>
                    <ul className="space-y-3 text-sm justify-items-center">
                        <li className="flex items-start gap-2">
                            <FaMapMarkerAlt className="mt-1 text-sky-400" />
                            <span>Kathmandu, Nepal</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaPhoneAlt className="text-sky-400" />
                            <a href="tel:+9779800000000">+977 9800000000</a>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaEnvelope className="text-sky-400" />
                            <a href="mailto:info@nepalpropertyhub.com">info@nepalpropertyhub.com</a>
                        </li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold text-sky-300 mb-3">Follow Us</h3>
                    <div className="flex gap-4 justify-center">
                        <Link to="#" className="p-2 bg-sky-500 rounded-full hover:bg-sky-600 transition"><FaFacebookF /></Link>
                        <Link to="#" className="p-2 bg-pink-500 rounded-full hover:bg-pink-600 transition"><FaInstagram /></Link>
                        <Link to="#" className="p-2 bg-blue-700 rounded-full hover:bg-blue-800 transition"><FaLinkedinIn /></Link>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="text-center text-xs text-slate-400 py-4">
                &copy; {new Date().getFullYear()} Nepal Property Hub. All rights reserved.
            </div>
        </footer>
    );
}
