import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, CheckCircle, Clock, DollarSign, XCircle, ArrowRight, AlertTriangle, HelpCircle, ChevronDown } from 'lucide-react';

const timelineSteps = [
  { icon: RefreshCw, label: 'Submitted', desc: 'Request received and logged with a case number', color: 'bg-blue-500' },
  { icon: Clock, label: 'Under Review', desc: 'Our team reviews your request within 2 business days', color: 'bg-otb-orange' },
  { icon: CheckCircle, label: 'Approved', desc: 'Refund approved and processed to your original payment method', color: 'bg-green-500' },
  { icon: DollarSign, label: 'Payment Sent', desc: 'Funds transferred — typically 5–10 working days to appear', color: 'bg-emerald-600' },
];

const cancellationFees = [
  { period: '12+ weeks before departure', fee: 'Deposit only', percent: '\u2014' },
  { period: '8\u201312 weeks before departure', fee: '30% of total cost', percent: '30%' },
  { period: '6\u20138 weeks before departure', fee: '50% of total cost', percent: '50%' },
  { period: '4\u20136 weeks before departure', fee: '60% of total cost', percent: '60%' },
  { period: '2\u20134 weeks before departure', fee: '80% of total cost', percent: '80%' },
  { period: '0\u20132 weeks before departure', fee: '100% of total cost', percent: '100%' },
];

const policies = [
  { icon: CheckCircle, title: 'Full Refund Eligibility', color: 'text-green-500 bg-green-50', items: ['On The Beach cancels your holiday', 'FCDO advises against travel to your destination', 'Significant change to your flight or hotel', 'Natural disaster or major event at destination'] },
  { icon: AlertTriangle, title: 'Partial Refund', color: 'text-otb-orange bg-orange-50', items: ['Cancellation more than 8 weeks before departure', 'Some components cancelled but not all', 'Airline cancellation (flight portion only)', 'Medical cancellation with insurance claim'] },
  { icon: XCircle, title: 'No Refund', color: 'text-red-500 bg-red-50', items: ['Cancellation within 2 weeks of departure', 'No-show at the airport or hotel', 'Voluntary name change after cutoff date', 'Cancellation due to change of mind'] },
];

function RefundTimeline() {
  return (
    <div className="relative pl-12 space-y-0">
      {timelineSteps.map((step, i) => (
        <div key={step.label} className="relative pb-8 last:pb-0">
          {i < timelineSteps.length - 1 && <div className="absolute left-[-32px] top-10 w-0.5 bottom-0 bg-gradient-to-b from-gray-200 to-gray-100" />}
          <div className={`absolute left-[-40px] top-0 w-9 h-9 rounded-full ${step.color} flex items-center justify-center shadow-md`}>
            <step.icon className="w-4 h-4 text-white" />
          </div>
          <div className="card p-4 ml-2">
            <h4 className="font-bold text-gray-900 text-sm">{step.label}</h4>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{step.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const eligibilityReasons = [
  { value: 'change_of_mind', label: 'Change of mind' },
  { value: 'illness', label: 'Illness or medical emergency' },
  { value: 'bereavement', label: 'Bereavement' },
  { value: 'redundancy', label: 'Redundancy' },
  { value: 'otb_cancelled', label: 'On The Beach cancelled my holiday' },
  { value: 'fcdo', label: 'FCDO advises against travel' },
  { value: 'flight_cancelled', label: 'My flight was cancelled' },
];

const bookingTypes = [
  { value: 'package', label: 'Package Holiday (flights + hotel)' },
  { value: 'hotel_only', label: 'Hotel only' },
  { value: 'flight_only', label: 'Flights only' },
];

function getWeeksUntil(dateStr: string): number {
  return Math.floor((new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 7));
}

function getEligibility(weeks: number, reason: string): { eligible: 'full' | 'partial' | 'none' | 'insurance'; message: string; action: string } {
  if (reason === 'otb_cancelled' || reason === 'fcdo' || reason === 'flight_cancelled')
    return { eligible: 'full', message: 'You are likely eligible for a full refund. When On The Beach cancels a holiday or the FCDO advises against travel, customers are entitled to a full refund within 14 working days.', action: 'Submit a Refund Request' };
  if (reason === 'illness' || reason === 'bereavement' || reason === 'redundancy')
    return { eligible: 'insurance', message: 'This type of cancellation is typically covered by travel insurance rather than our standard refund policy. Please contact your insurer. Standard cancellation fees may still apply.', action: 'Contact Our Team' };
  if (weeks >= 12) return { eligible: 'partial', message: 'As your departure is more than 12 weeks away, you can cancel for loss of deposit only. The remainder would be refunded.', action: 'Submit a Cancellation Request' };
  if (weeks >= 8) return { eligible: 'partial', message: 'With 8\u201312 weeks until departure, a cancellation fee of 30% applies. The remaining 70% would be refunded.', action: 'Submit a Cancellation Request' };
  if (weeks >= 4) return { eligible: 'partial', message: 'With 4\u20138 weeks until departure, a cancellation fee of 60% applies. The remaining 40% would be refunded.', action: 'Submit a Cancellation Request' };
  if (weeks >= 2) return { eligible: 'partial', message: 'With 2\u20134 weeks until departure, a cancellation fee of 80% applies. Only 20% would be refunded.', action: 'Contact Our Team' };
  return { eligible: 'none', message: 'Unfortunately, with fewer than 2 weeks until departure, 100% cancellation fees apply for a change-of-mind cancellation. No refund would be due.', action: 'Contact Our Team' };
}

export default function RefundsPage() {
  const [departureDate, setDepartureDate] = useState('');
  const [reason, setReason] = useState('');
  const [bookingType, setBookingType] = useState('');
  const [result, setResult] = useState<ReturnType<typeof getEligibility> | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in-view')), { threshold: 0.1 });
    el.querySelectorAll('.animate-on-scroll').forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  const handleCheck = () => { if (!departureDate || !reason || !bookingType) return; setResult(getEligibility(getWeeksUntil(departureDate), reason)); };

  const resultColors = { full: 'border-green-200 bg-green-50', partial: 'border-orange-200 bg-orange-50', none: 'border-red-200 bg-red-50', insurance: 'border-blue-200 bg-blue-50' };

  return (
    <div ref={sectionRef} className="pt-16 min-h-screen">
      <div className="bg-gradient-to-br from-otb-orange to-red-500 pt-12 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <RefreshCw className="w-12 h-12 text-orange-200 mx-auto mb-4" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Refunds & Cancellations</h1>
          <p className="text-orange-100 text-lg">Everything you need to know about cancelling your holiday and getting a refund</p>
        </div>
      </div>

      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll"><h2 className="section-title">Refund Policy</h2><p className="text-gray-500">Understanding when you can claim a refund</p></div>
          <div className="grid md:grid-cols-3 gap-6">
            {policies.map((policy, i) => (
              <div key={policy.title} className="card p-6 animate-on-scroll" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${policy.color}`}><policy.icon className="w-6 h-6" /></div>
                <h3 className="font-bold text-gray-900 mb-3">{policy.title}</h3>
                <ul className="space-y-2">
                  {policy.items.map((item) => (<li key={item} className="flex items-start gap-2 text-sm text-gray-600"><div className="w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0 mt-1.5" />{item}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 animate-on-scroll">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4"><HelpCircle className="w-6 h-6 text-otb-orange" /></div>
            <h2 className="section-title">Refund Eligibility Checker</h2>
            <p className="text-gray-500">Answer a few questions to see if you may be eligible for a refund</p>
          </div>
          <div className="card p-6 sm:p-8 animate-on-scroll">
            <div className="space-y-5">
              <div>
                <label className="label">Departure Date *</label>
                <input type="date" value={departureDate} onChange={(e) => { setDepartureDate(e.target.value); setResult(null); }} className="input-field" min={new Date().toISOString().split('T')[0]} />
              </div>
              <div>
                <label className="label">Reason for Cancellation *</label>
                <div className="relative">
                  <select value={reason} onChange={(e) => { setReason(e.target.value); setResult(null); }} className="input-field appearance-none pr-10">
                    <option value="">Select a reason...</option>
                    {eligibilityReasons.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="label">Booking Type *</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {bookingTypes.map((opt) => (
                    <button key={opt.value} type="button" onClick={() => { setBookingType(opt.value); setResult(null); }}
                      className={`p-3 rounded-xl border-2 text-sm font-semibold transition-all ${bookingType === opt.value ? 'border-otb-orange bg-orange-50 text-otb-coral' : 'border-gray-200 text-gray-600 hover:border-orange-300'}`}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleCheck} disabled={!departureDate || !reason || !bookingType}
                className="w-full bg-otb-orange hover:bg-otb-coral disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3.5 rounded-xl transition-all duration-150">
                Check My Eligibility
              </button>
            </div>
            {result && (
              <div className={`mt-6 border-2 rounded-xl p-5 ${resultColors[result.eligible]}`}>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-gray-800 text-sm leading-relaxed mb-4">{result.message}</p>
                    <p className="text-xs text-gray-500 mb-4">This is an estimate only. Your actual refund entitlement may vary based on your specific booking terms and travel insurance.</p>
                    <Link to="/contact" className="inline-flex items-center gap-2 bg-otb-orange hover:bg-otb-coral text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
                      {result.action} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="animate-on-scroll">
              <h2 className="section-title">Refund Process</h2>
              <p className="text-gray-500 mb-10">What happens after you submit a refund request</p>
              <RefundTimeline />
            </div>
            <div className="animate-on-scroll">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Cancellation Fee Table</h2>
              <p className="text-gray-500 mb-6 text-sm">Fees for voluntary cancellations from all holiday components</p>
              <div className="overflow-x-auto rounded-xl border border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-4 py-3 font-bold text-gray-700">Notice Period</th>
                      <th className="text-left px-4 py-3 font-bold text-gray-700">Cancellation Fee</th>
                      <th className="text-center px-4 py-3 font-bold text-gray-700">Loss</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cancellationFees.map((row, i) => (
                      <tr key={row.period} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                        <td className="px-4 py-3 text-gray-700">{row.period}</td>
                        <td className="px-4 py-3 text-gray-700">{row.fee}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${
                            row.percent === '\u2014' ? 'bg-gray-100 text-gray-500' :
                            parseInt(row.percent) <= 30 ? 'bg-green-100 text-green-700' :
                            parseInt(row.percent) <= 60 ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>{row.percent}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-400 mt-3">* Cancellation fees are calculated on the total booking value and are non-negotiable.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-orange-50 py-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center animate-on-scroll">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Ready to submit a refund request?</h2>
          <p className="text-gray-500 mb-6">Our team will review your request within 2 business days and get back to you promptly.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-otb-orange hover:bg-otb-coral text-white font-bold px-8 py-4 rounded-xl transition-all duration-150 shadow-md hover:shadow-lg text-lg">
            Submit Refund Request <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
