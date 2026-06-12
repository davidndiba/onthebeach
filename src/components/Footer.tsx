import { Link } from 'react-router-dom';
import { Umbrella, Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  'Support': [
    { label: 'FAQs', to: '/faq' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Booking Help', to: '/booking-help' },
    { label: 'Refunds & Cancellations', to: '/refunds' },
    { label: 'Make a Complaint', to: '/contact' },
  ],
  'Company': [
    { label: 'About Us', to: '/' },
    { label: 'Careers', to: '/' },
    { label: 'Press', to: '/' },
    { label: 'Blog', to: '/' },
    { label: 'Affiliate Programme', to: '/' },
  ],
  'Legal': [
    { label: 'Terms & Conditions', to: '/' },
    { label: 'Privacy Policy', to: '/' },
    { label: 'Cookie Policy', to: '/' },
    { label: 'ATOL Protection', to: '/' },
    { label: 'Accessibility', to: '/' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-otb-navy text-white">
      <div className="overflow-hidden leading-none">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 48L60 42.7C120 37.3 240 26.7 360 21.3C480 16 600 16 720 21.3C840 26.7 960 37.3 1080 40C1200 42.7 1320 37.3 1380 34.7L1440 32V0H0V48Z" fill="#F5F5F5"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="bg-otb-orange rounded-xl p-1.5">
                <Umbrella className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <span className="font-extrabold text-otb-orange text-lg">On The Beach</span>
                <span className="block text-[10px] font-semibold text-gray-400 uppercase tracking-widest -mt-0.5">Support Center</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              We're here to help make your holiday as smooth as possible — before, during, and after your trip.
            </p>
            <div className="space-y-2.5 text-sm text-gray-400">
              <div className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-otb-orange flex-shrink-0" /><span>+447916628641 (Free from UK landlines)</span></div>
              <div className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-otb-orange flex-shrink-0" /><span>onthe_beachholidays1@outlook.com</span></div>
              <div className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-otb-orange flex-shrink-0 mt-0.5" /><span>On The Beach Ltd, Manchester, UK</span></div>
            </div>
            <div className="flex gap-3 mt-6">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-otb-orange flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-gray-400 hover:text-otb-orange text-sm transition-colors duration-150">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; 2024 On The Beach Ltd. All rights reserved. ATOL Protected.</p>
          <p className="flex items-center gap-2">
            <span className="inline-flex w-6 h-4 bg-otb-orange rounded text-white text-[9px] font-extrabold items-center justify-center">ATOL</span>
            ATOL Number 5788
          </p>
        </div>
      </div>
    </footer>
  );
}
