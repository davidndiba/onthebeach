import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Edit3, Luggage, Laptop, CreditCard, PlaneTakeoff, CalendarDays, ArrowRight, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const steps = [
  { icon: Search, title: 'Finding Your Booking Reference', color: 'bg-blue-500',
    steps: ['Check your original booking confirmation email — the reference appears at the top', 'Log in to your On The Beach account and go to "My Bookings"', 'Look on any correspondence letters or SMS messages from us', 'It will be in the format OTB followed by 7 digits (e.g. OTB1234567)'] },
  { icon: Edit3, title: 'Making Changes to Your Booking', color: 'bg-purple-500',
    steps: ['Log in to onthebeach.co.uk and navigate to "Manage My Booking"', 'Enter your booking reference and email address', 'Select the change you\'d like to make (dates, names, extras)', 'Review the amendment fee (if applicable) and confirm the change'] },
  { icon: Luggage, title: 'Adding Extras (Luggage, Seats, Transfers)', color: 'bg-green-500',
    steps: ['Go to "Manage My Booking" and select "Add Extras"', 'Choose from baggage allowances (15kg, 20kg, 23kg, or 30kg)', 'Select your preferred seats using the interactive seat map', 'Add airport transfers, car hire, or travel extras'] },
  { icon: Laptop, title: 'Checking In Online', color: 'bg-otb-orange',
    steps: ['Online check-in usually opens 7–14 days before your departure', 'Visit your airline\'s website directly and enter your flight booking reference', 'Select your seats if you haven\'t already done so', 'Download or print your boarding pass — some airlines require a paper copy'] },
];

const bookingFaqs = [
  { q: 'What if I\'ve lost my booking confirmation email?', a: 'Don\'t panic! Log in to your On The Beach account to find your booking details. If you\'ve forgotten your password, use the "Forgot Password" link. Alternatively, contact our support team with your full name, email address, and travel dates.' },
  { q: 'How far in advance can I make changes?', a: 'Most changes can be made up to 2 weeks before departure, though some flight changes may have a cutoff of 4 weeks. Name changes should be made as early as possible.' },
  { q: 'Can I upgrade my hotel or flight after booking?', a: 'In some cases, yes! Subject to availability and price differences, you can upgrade your hotel room or change to a different flight. Contact our team or use the "Manage My Booking" portal to check options.' },
  { q: 'What happens if I miss my flight?', a: 'If you miss your outbound flight, the rest of your holiday package may be affected. Contact us immediately on our emergency helpline. In some cases, we may be able to rebook you on a later flight, but additional costs will apply.' },
  { q: 'Can I add passengers to my existing booking?', a: 'Adding passengers after booking is subject to availability on the same flight and hotel. Contact our support team to check availability. There may be a price difference if rates have changed since your original booking.' },
];

function BookingFaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-orange-50 transition-colors" onClick={() => setOpen(!open)}>
        <span className={`font-semibold text-sm pr-4 ${open ? 'text-otb-orange' : 'text-gray-800'}`}>{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-otb-orange flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
      </button>
      <div className="accordion-content" style={{ maxHeight: open ? '400px' : '0', opacity: open ? 1 : 0 }}>
        <p className="px-5 pb-4 pt-1 text-gray-600 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function BookingHelpPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in-view')), { threshold: 0.1 });
    el.querySelectorAll('.animate-on-scroll').forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="pt-16 min-h-screen">
      <div className="bg-gradient-to-br from-otb-orange to-red-500 pt-12 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <CalendarDays className="w-12 h-12 text-orange-200 mx-auto mb-4" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Booking Help</h1>
          <p className="text-orange-100 text-lg">Step-by-step guides for the most common booking tasks</p>
        </div>
      </div>

      <section className="bg-white px-4 sm:px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="section-title">How-to Guides</h2>
            <p className="text-gray-500">Follow these steps to manage your booking with ease</p>
          </div>
          <div className="space-y-10">
            {steps.map((guide, gi) => (
              <div key={guide.title} className="card overflow-hidden animate-on-scroll" style={{ transitionDelay: `${gi * 100}ms` }}>
                <div className={`${guide.color} p-6 flex items-center gap-4`}>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center"><guide.icon className="w-6 h-6 text-white" /></div>
                  <h3 className="text-xl font-bold text-white">{guide.title}</h3>
                </div>
                <div className="p-6">
                  <ol className="space-y-4">
                    {guide.steps.map((step, si) => (
                      <li key={si} className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-orange-100 text-otb-orange font-extrabold text-sm flex items-center justify-center flex-shrink-0">{si + 1}</span>
                        <p className="text-gray-700 text-sm leading-relaxed pt-1">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 animate-on-scroll"><h2 className="section-title">Quick Actions</h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: CreditCard, label: 'Pay Balance', desc: 'Make a payment towards your booking' },
              { icon: Luggage, label: 'Add Baggage', desc: 'Increase your luggage allowance' },
              { icon: PlaneTakeoff, label: 'Check In', desc: 'Start online check-in for your flight' },
              { icon: Edit3, label: 'Amend Booking', desc: 'Change dates, names, or details' },
            ].map((item, i) => (
              <Link key={item.label} to="/contact" className="card p-5 flex flex-col items-center text-center group animate-on-scroll" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-otb-orange transition-colors">
                  <item.icon className="w-6 h-6 text-otb-orange group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1 text-sm">{item.label}</h4>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 animate-on-scroll">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4"><HelpCircle className="w-6 h-6 text-otb-orange" /></div>
            <h2 className="section-title">Booking FAQs</h2>
          </div>
          <div className="space-y-3">{bookingFaqs.map((faq) => <BookingFaqItem key={faq.q} q={faq.q} a={faq.a} />)}</div>
          <div className="mt-10 bg-orange-50 border border-orange-100 rounded-2xl p-6 text-center animate-on-scroll">
            <h3 className="font-bold text-gray-900 mb-2">Still need help with your booking?</h3>
            <p className="text-gray-500 text-sm mb-5">Our team is available 7 days a week to assist with any booking questions</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-otb-orange hover:bg-otb-coral text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Contact Support <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
