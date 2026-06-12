import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    category: 'Booking & Payments', id: 'booking',
    items: [
      { q: 'How do I make a booking on On The Beach?', a: 'You can book directly on our website by searching for your destination, selecting your dates, and choosing your hotel and flights. Payment can be made by credit or debit card. Once confirmed, you\'ll receive a booking confirmation email with your unique booking reference.' },
      { q: 'Can I pay for my holiday in instalments?', a: 'Yes! We offer a flexible payment plan where you can pay a deposit to secure your booking and then spread the remaining balance in monthly instalments, interest-free. Your balance must be paid in full at least 12 weeks before your departure date.' },
      { q: 'What does my booking reference look like?', a: 'Your booking reference is a unique alphanumeric code (e.g., OTB1234567) included in your booking confirmation email. You\'ll need this to manage your booking, check in online, or contact our support team.' },
      { q: 'How do I make changes to my booking?', a: 'You can manage most changes through the "My Bookings" section of our website. Simply log in, find your booking using your reference number, and select the change you\'d like to make. Amendment fees may apply.' },
      { q: 'Is my holiday ATOL protected?', a: 'Absolutely. On The Beach is fully ATOL protected (ATOL number 5788). This means that if we were to cease trading, your money is protected and you\'d be able to either complete your holiday or claim a refund.' },
      { q: 'What payment methods do you accept?', a: 'We accept all major debit and credit cards including Visa, Mastercard, and American Express. We do not charge credit card fees. We also accept PayPal for full payments.' },
    ],
  },
  {
    category: 'Flights & Baggage', id: 'flights',
    items: [
      { q: 'How much hand luggage can I bring?', a: 'Hand luggage allowances vary by airline. Most airlines allow one cabin bag (typically 55cm x 40cm x 20cm, up to 10kg). Some budget airlines may only allow a small personal item for free. Always check your specific airline\'s policy.' },
      { q: 'How do I add extra luggage to my booking?', a: 'You can add extra baggage through the "Manage My Booking" section or by contacting our support team. We recommend adding luggage as early as possible as prices increase closer to departure.' },
      { q: 'Can I choose my seat on the flight?', a: 'Yes, seat selection is available for most flights. You can choose your seats through the "Manage My Booking" portal or directly with the airline after booking. Seat selection fees vary by airline and seat type.' },
      { q: 'What happens if my flight is cancelled?', a: 'If your flight is cancelled by the airline, you are entitled to a full refund or alternative travel arrangements under EU Regulation 261/2004. We\'ll contact you directly to discuss your options.' },
      { q: 'How early should I arrive at the airport?', a: 'We recommend arriving at the airport at least 2 hours before a short-haul flight and 3 hours before a long-haul flight. Check your airline\'s specific recommendations.' },
      { q: 'Can I pre-order airport meals or upgrades?', a: 'Yes, many airlines allow you to pre-order meals, purchase seat upgrades, or add other extras through the airline\'s website or our "Manage My Booking" service.' },
    ],
  },
  {
    category: 'Hotels & Accommodation', id: 'hotels',
    items: [
      { q: 'What does "board basis" mean?', a: 'Board basis refers to what meals are included: Room Only (RO) = no meals, Bed & Breakfast (BB) = breakfast, Half Board (HB) = breakfast and dinner, Full Board (FB) = all three meals, All Inclusive (AI) = all meals and drinks included.' },
      { q: 'What time is check-in and check-out?', a: 'Standard check-in is usually 3pm and check-out is midday. However, times vary by hotel. Early check-in and late check-out can sometimes be arranged directly with the hotel.' },
      { q: 'My hotel doesn\'t match what was described — what do I do?', a: 'If your accommodation does not match its description, please speak to the hotel management first to attempt to resolve it. If unresolved, contact our 24/7 in-resort helpline immediately.' },
      { q: 'Can I request a specific room type?', a: 'Yes, you can note preferences such as sea view, non-smoking, or ground floor when booking. However, room requests cannot be guaranteed as they are subject to availability on arrival.' },
      { q: 'What should I do if I have a complaint about my hotel?', a: 'Raise the issue with the hotel or resort representative immediately so they have the opportunity to resolve it. Keep a record of your complaint. If unresolved, use our complaints form to escalate.' },
      { q: 'Is my hotel booking guaranteed?', a: 'All hotels are confirmed at the time of booking. In the very rare event that a hotel cannot accommodate your booking, we\'ll contact you and arrange equivalent or upgraded accommodation at no extra cost.' },
    ],
  },
  {
    category: 'Refunds & Cancellations', id: 'refunds',
    items: [
      { q: 'How do I cancel my holiday?', a: 'You can cancel your booking through "Manage My Booking" or by contacting our customer services team. Cancellation fees apply depending on how far in advance you cancel.' },
      { q: 'How long does a refund take to process?', a: 'Refunds are typically processed within 14 working days of approval. During peak periods, this may take up to 28 working days. The refund will be returned to the original payment method.' },
      { q: 'What is the cancellation fee structure?', a: 'Cancellation fees are: 12+ weeks before departure = deposit only; 8–12 weeks = 30% of total cost; 4–8 weeks = 60% of total cost; 2–4 weeks = 80% of total cost; under 2 weeks = 100% of total cost.' },
      { q: 'Can I get a refund if I cancel due to illness?', a: 'Cancellation due to illness is subject to your travel insurance policy rather than our standard refund policy. You may be able to claim back the cancellation fees from your insurer.' },
      { q: 'What happens if On The Beach cancels my holiday?', a: 'If we cancel your holiday, you are entitled to a full refund within 14 days, or you can choose an alternative holiday of equivalent or greater value.' },
      { q: 'Can I transfer my booking to another person?', a: 'Yes, bookings can usually be transferred to another person up to 4 weeks before departure. A name change fee applies. Please contact our support team to arrange this.' },
    ],
  },
  {
    category: 'Travel Insurance', id: 'insurance',
    items: [
      { q: 'Does On The Beach offer travel insurance?', a: 'We strongly recommend taking out travel insurance when you book. We offer competitive travel insurance policies through our partners, covering medical emergencies, cancellation, curtailment, and more.' },
      { q: 'What does travel insurance typically cover?', a: 'Standard travel insurance typically covers: medical expenses abroad, emergency repatriation, cancellation and curtailment, lost or delayed baggage, travel delays, personal liability, and legal costs.' },
      { q: 'Do I need travel insurance if I have an EHIC/GHIC card?', a: 'Your EHIC or GHIC provides access to state-provided healthcare in the EU, but does not replace travel insurance. It won\'t cover repatriation costs, private treatment, lost baggage, or cancellation costs.' },
      { q: 'How do I make an insurance claim?', a: 'Contact your insurer as soon as possible. You\'ll need your policy number, booking reference, evidence of the issue (e.g., medical reports, receipts, police reports), and your bank details for payment.' },
      { q: 'Can I add insurance after booking?', a: 'Yes, you can add travel insurance after booking, but we recommend doing so as soon as possible. Some benefits, such as cancellation cover, only apply from the date the policy is taken out.' },
    ],
  },
  {
    category: 'COVID & Travel Restrictions', id: 'covid',
    items: [
      { q: 'Do I need proof of vaccination to travel?', a: 'Entry requirements vary significantly by destination and are subject to change. We recommend checking the FCDO travel advice page for your destination before travelling.' },
      { q: 'What happens if my destination has a travel ban?', a: 'If the FCDO advises against travel to your destination, you may be eligible for a refund or to transfer to an alternative destination. Please contact our support team as soon as a travel ban is announced.' },
      { q: 'Can I get a refund if I can\'t travel due to COVID restrictions?', a: 'If the UK government imposes travel restrictions preventing your trip, you may be eligible for a refund under the force majeure provisions. The exact outcome depends on the nature of the restriction.' },
      { q: 'Do I need a COVID test to travel?', a: 'Testing requirements have largely been lifted, but individual countries may still require evidence of vaccination or a negative test. Check FCDO travel advice for your specific destination.' },
      { q: 'What if I test positive for COVID just before my holiday?', a: 'If you test positive shortly before departure and cannot travel, this is typically covered by a comprehensive travel insurance policy under the cancellation clause. Contact your insurer as soon as possible.' },
    ],
  },
];

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-orange-50 transition-colors duration-150" onClick={onToggle}>
        <span className={`font-semibold text-sm sm:text-base pr-4 ${open ? 'text-otb-orange' : 'text-gray-800'}`}>{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-otb-orange flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
      </button>
      <div className="accordion-content" style={{ maxHeight: open ? '600px' : '0', opacity: open ? 1 : 0 }}>
        <p className="px-5 pb-5 pt-1 text-gray-600 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = faqData
    .map((cat) => ({ ...cat, items: cat.items.filter((item) => item.q.toLowerCase().includes(query.toLowerCase()) || item.a.toLowerCase().includes(query.toLowerCase())) }))
    .filter((cat) => (activeCategory ? cat.id === activeCategory : true))
    .filter((cat) => cat.items.length > 0);

  const totalResults = filtered.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-otb-orange to-red-500 pt-12 pb-16 px-4 sm:px-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Frequently Asked Questions</h1>
        <p className="text-orange-100 mb-8">Browse our comprehensive FAQ database or search for your answer</p>
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search FAQs..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-800 shadow-lg" />
          </div>
          {query && <p className="text-orange-100 text-sm mt-3">Found {totalResults} result{totalResults !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;</p>}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          <button onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === null ? 'bg-otb-orange text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-otb-orange'}`}>
            All Categories
          </button>
          {faqData.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat.id ? 'bg-otb-orange text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-otb-orange'}`}>
              {cat.category}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">No results found</h3>
            <p className="text-gray-400">Try a different search term or browse all categories</p>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((cat) => (
              <div key={cat.id}>
                <h2 className="text-xl font-extrabold text-gray-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-6 bg-otb-orange rounded-full" />{cat.category}
                </h2>
                <div className="space-y-3">
                  {cat.items.map((item) => {
                    const key = `${cat.id}-${item.q}`;
                    return <FAQItem key={key} q={item.q} a={item.a} open={openItem === key} onToggle={() => setOpenItem(openItem === key ? null : key)} />;
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
