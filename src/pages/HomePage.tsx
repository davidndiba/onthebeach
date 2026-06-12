import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, CalendarDays, RefreshCw, AlertTriangle,
  Luggage, Hotel, FileText, ArrowRight, Star,
  ShieldCheck, Clock, Users, TrendingUp, Sun, Waves
} from 'lucide-react';

const quickActions = [
  { icon: CalendarDays, title: 'Booking Help', desc: 'Find your booking, make changes, add extras', to: '/booking-help', color: 'bg-blue-50 text-blue-600' },
  { icon: RefreshCw, title: 'Refunds & Cancellations', desc: 'Cancel your trip, request a refund', to: '/refunds', color: 'bg-green-50 text-green-600' },
  { icon: AlertTriangle, title: 'Complaints', desc: 'Raise a formal complaint about your holiday', to: '/contact', color: 'bg-red-50 text-red-600' },
  { icon: Luggage, title: 'Baggage & Flights', desc: 'Baggage allowances, seat selection, check-in', to: '/faq', color: 'bg-purple-50 text-purple-600' },
  { icon: Hotel, title: 'Hotel Issues', desc: 'Problems with your accommodation', to: '/contact', color: 'bg-yellow-50 text-yellow-600' },
  { icon: FileText, title: 'Travel Documents', desc: 'Passports, visas, ESTA requirements', to: '/faq', color: 'bg-orange-50 text-orange-600' },
];

const popularTopics = [
  { q: 'How do I find my booking reference?', to: '/booking-help' },
  { q: 'Can I change my flight after booking?', to: '/faq' },
  { q: 'What is your cancellation policy?', to: '/refunds' },
  { q: 'How do I add extra luggage?', to: '/booking-help' },
  { q: 'How long does a refund take?', to: '/refunds' },
  { q: 'What documents do I need to travel?', to: '/faq' },
  { q: 'How do I check in online?', to: '/booking-help' },
  { q: 'My flight has been cancelled, what do I do?', to: '/contact' },
];

const stats = [
  { icon: Users, value: '10M+', label: 'Holidays Booked' },
  { icon: Star, value: '4.5\u2605', label: 'Trustpilot Rating' },
  { icon: Clock, value: '24/7', label: 'Customer Support' },
  { icon: ShieldCheck, value: 'ATOL', label: 'Fully Protected' },
  { icon: TrendingUp, value: '15+', label: 'Years Experience' },
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in-view')),
      { threshold: 0.1 }
    );
    el.querySelectorAll('.animate-on-scroll').forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/faq?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={sectionRef}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-otb-orange via-orange-500 to-red-500 pt-28 pb-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-8 left-16 w-48 h-48 rounded-full bg-yellow-300 blur-3xl" />
        </div>
        <Sun className="absolute top-24 right-12 w-20 h-20 text-yellow-300 opacity-30 animate-spin" style={{ animationDuration: '20s' }} />
        <Waves className="absolute bottom-6 left-0 right-0 text-orange-400 opacity-20 w-full" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-5 animate-fadeUp">
            <ShieldCheck className="w-4 h-4" /> ATOL Protected Holidays
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-5 animate-fadeUp" style={{ animationDelay: '0.1s' }}>
            How can we help<br />you today?
          </h1>
          <p className="text-orange-100 text-lg font-medium mb-10 max-w-xl mx-auto animate-fadeUp" style={{ animationDelay: '0.2s' }}>
            Find answers, manage your booking, or speak with our team — we're here whenever you need us.
          </p>

          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto animate-fadeUp" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center bg-white rounded-2xl shadow-xl overflow-hidden">
              <Search className="ml-5 w-5 h-5 text-gray-400 flex-shrink-0" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for help — e.g. 'refund', 'change flight'..."
                className="flex-1 px-4 py-4 text-gray-800 text-base focus:outline-none bg-transparent" />
              <button type="submit" className="m-2 bg-otb-orange hover:bg-otb-coral text-white font-bold px-6 py-2.5 rounded-xl transition-colors duration-150 text-sm">
                Search
              </button>
            </div>
          </form>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 53.3C120 46.7 240 33.3 360 26.7C480 20 600 20 720 26.7C840 33.3 960 46.7 1080 50C1200 53.3 1320 46.7 1380 43.3L1440 40V60H0Z" fill="#F5F5F5"/>
          </svg>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-gray-50 pt-16 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="section-title">How can we help?</h2>
            <p className="text-gray-500 text-lg">Select a topic to find the help you need</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((item, i) => (
              <Link key={item.title} to={item.to} className="card p-6 flex items-start gap-4 group animate-on-scroll" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-otb-orange transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-otb-orange flex-shrink-0 mt-0.5 transition-all group-hover:translate-x-1 duration-150" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="bg-white py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="animate-on-scroll">
                <p className="text-otb-orange font-bold text-sm uppercase tracking-widest mb-3">Popular Topics</p>
                <h2 className="section-title">Frequently asked questions</h2>
                <p className="text-gray-500 mb-8">Quick answers to the questions we hear most often.</p>
              </div>
              <ul className="space-y-3">
                {popularTopics.map((topic, i) => (
                  <li key={topic.q} className="animate-on-scroll" style={{ transitionDelay: `${i * 60}ms` }}>
                    <Link to={topic.to} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50 group transition-all duration-150">
                      <div className="w-2 h-2 rounded-full bg-otb-orange flex-shrink-0" />
                      <span className="text-gray-700 group-hover:text-otb-coral font-medium text-sm flex-1">{topic.q}</span>
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-otb-orange transition-all group-hover:translate-x-0.5 duration-150" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 animate-on-scroll">
                <Link to="/faq" className="inline-flex items-center gap-2 text-otb-orange font-bold hover:text-otb-coral transition-colors group">
                  View all FAQs <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="animate-on-scroll">
              <div className="bg-gradient-to-br from-otb-orange to-red-500 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-20"><Sun className="w-24 h-24 text-yellow-200" /></div>
                <h3 className="text-2xl font-extrabold mb-3">Can't find what you need?</h3>
                <p className="text-orange-100 mb-6 leading-relaxed">Our friendly support team is available 7 days a week to help with any questions about your holiday booking.</p>
                <div className="space-y-3">
                  <Link to="/contact" className="flex items-center justify-center gap-2 bg-white text-otb-orange font-bold px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors w-full">Contact Our Team</Link>
                  <a href="tel:+441234567890" className="flex items-center justify-center gap-2 border-2 border-white/50 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors w-full">Call +447916628641</a>
                </div>
              </div>
              <div className="mt-6 card p-6">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-4 h-4 text-otb-orange" /> Opening Hours</h4>
                <div className="space-y-2 text-sm">
                  {[['Monday – Friday', '8am – 10pm'], ['Saturday', '9am – 6pm'], ['Sunday', '10am – 5pm'], ['Bank Holidays', '10am – 4pm']].map(([day, time]) => (
                    <div key={day} className="flex justify-between"><span className="text-gray-500">{day}</span><span className="font-semibold text-gray-800">{time}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center animate-on-scroll" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-otb-orange" />
                </div>
                <div className="text-2xl font-extrabold text-gray-900">{stat.value}</div>
                <div className="text-xs font-semibold text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
