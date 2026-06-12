import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Umbrella, Phone, MessageCircle } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/faq', label: 'FAQs' },
  { to: '/booking-help', label: 'Booking Help' },
  { to: '/refunds', label: 'Refunds' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-otb-orange rounded-xl p-1.5 group-hover:bg-otb-coral transition-colors">
              <Umbrella className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-otb-orange text-lg">On The Beach</span>
              <span className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest -mt-0.5">Support Center</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${location.pathname === link.to ? 'bg-otb-orange text-white' : 'text-gray-700 hover:text-otb-orange hover:bg-orange-50'}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+441234567890" className="flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-otb-orange transition-colors">
              <Phone className="w-4 h-4" /> +447916628641
            </a>
            <Link to="/contact" className="flex items-center gap-1.5 bg-otb-orange hover:bg-otb-coral text-white text-sm font-bold px-4 py-2 rounded-xl transition-all duration-150 shadow-sm hover:shadow-md">
              <MessageCircle className="w-4 h-4" /> Get Help
            </Link>
          </div>

          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1 animate-fadeIn">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}
                className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${location.pathname === link.to ? 'bg-otb-orange text-white' : 'text-gray-700 hover:bg-orange-50 hover:text-otb-orange'}`}>
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-100 px-4">
              <a href="tel:+441234567890" className="flex items-center gap-1.5 text-sm font-semibold text-gray-600">
                <Phone className="w-4 h-4" /> +447916628641
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
