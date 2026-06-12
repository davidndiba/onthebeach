import { useState, useCallback, useRef } from 'react';
import { Upload, X, File, Image, Check, AlertCircle, ChevronDown, MessageCircle, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

// REPLACE WITH +447916628641SAPP NUMBER e.g. 447911123456
const WHATSAPP_NUMBER = '+447916628641';
// REPLACE WITH YOUR SUPPORT EMAIL
const SUPPORT_EMAIL = 'onthe_beachholidays1@outlook.com';

const FORM_TYPES = ['General Enquiry', 'Complaint', 'Booking Issue', 'Refund Request', 'Flight Problem', 'Hotel Problem'];
const ISSUE_CATEGORIES = ['Booking & Payments', 'Flight Changes', 'Hotel Issues', 'Refund Request', 'Cancellation', 'Travel Documents', 'Baggage', 'Other'];

interface FormData { name: string; email: string; phone: string; bookingRef: string; travelDate: string; issueCategory: string; priority: string; description: string; contactMethod: string; }
interface UploadedFile { name: string; size: number; type: string; preview?: string; }

const emptyForm: FormData = { name: '', email: '', phone: '', bookingRef: '', travelDate: '', issueCategory: '', priority: '', description: '', contactMethod: '' };

function FileUploadZone({ files, onFilesChange }: { files: UploadedFile[]; onFilesChange: (f: UploadedFile[]) => void }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback((newFiles: FileList) => {
    Array.from(newFiles).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onFilesChange([...files, { name: file.name, size: file.size, type: file.type, preview: file.type.startsWith('image/') ? dataUrl : undefined }]);
      };
      reader.readAsDataURL(file);
    });
  }, [files, onFilesChange]);

  return (
    <div>
      <label className="label">Attachments (optional)</label>
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${dragging ? 'border-otb-orange bg-orange-50' : 'border-gray-200 hover:border-orange-300 bg-gray-50 hover:bg-orange-50'}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files.length) processFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="w-8 h-8 text-otb-orange mx-auto mb-3" />
        <p className="text-sm font-semibold text-gray-700">Drag & drop files here, or <span className="text-otb-orange">browse</span></p>
        <p className="text-xs text-gray-400 mt-1">Supports: JPG, PNG, PDF, DOCX, HEIC (max 10MB each)</p>
        <input ref={inputRef} type="file" multiple accept="image/*,.pdf,.doc,.docx" className="hidden" onChange={(e) => e.target.files && processFiles(e.target.files)} />
      </div>
      {files.length > 0 && (
        <div className="mt-3 space-y-2">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-3">
              {f.preview ? <img src={f.preview} alt={f.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                : <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  {f.type.startsWith('image/') ? <Image className="w-5 h-5 text-otb-orange" /> : <File className="w-5 h-5 text-otb-orange" />}
                </div>}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-700 truncate">{f.name}</p>
                <p className="text-xs text-gray-400">{(f.size / 1024).toFixed(1)} KB</p>
              </div>
              <button type="button" onClick={(e) => { e.stopPropagation(); onFilesChange(files.filter((_, idx) => idx !== i)); }} className="p-1 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SelectField({ label, value, onChange, options, error, placeholder }: { label: string; value: string; onChange: (v: string) => void; options: string[]; error?: string; placeholder?: string }) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={`input-field appearance-none pr-10 ${error ? 'border-red-400 focus:ring-red-400' : ''}`}>
          <option value="">{placeholder || `Select ${label.toLowerCase()}`}</option>
          {options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.bookingRef.trim()) e.bookingRef = 'Booking reference is required';
    if (!form.travelDate) e.travelDate = 'Travel date is required';
    if (!form.issueCategory) e.issueCategory = 'Please select an issue category';
    if (!form.priority) e.priority = 'Please select a priority level';
    if (!form.contactMethod) e.contactMethod = 'Please select a preferred contact method';
    if (!form.description.trim()) e.description = 'Description is required';
    else if (form.description.trim().length < 50) e.description = `Please provide more detail (${form.description.trim().length}/50 minimum characters)`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMessage = () => `\u{1F3D6}\uFE0F ON THE BEACH - SUPPORT REQUEST\n\n\u{1F4CB} Issue Type: ${FORM_TYPES[activeTab]}\n\u{1F464} Name: ${form.name}\n\u{1F4E7} Email: ${form.email}\n\u{1F4DE} Phone: ${form.phone}\n\u{1F516} Booking Ref: ${form.bookingRef}\n\u2708\uFE0F Travel Date: ${form.travelDate}\n\u26A0\uFE0F Priority: ${form.priority}\n\n\u{1F4DD} Description:\n${form.description}\n\nSent via On The Beach Support Center`;

  const handleWhatsApp = () => {
    if (!validate()) return;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`, '_blank');
    setSubmitted(true);
  };

  const handleEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(`[${FORM_TYPES[activeTab]}] Booking Ref: ${form.bookingRef}`);
    window.open(`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${encodeURIComponent(buildMessage())}`, '_blank');
    setSubmitted(true);
  };

  const handleReset = () => { setForm(emptyForm); setFiles([]); setErrors({}); setSubmitted(false); };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><Check className="w-10 h-10 text-green-500" /></div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Request Sent!</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">Thank you, <strong>{form.name}</strong>! Your {FORM_TYPES[activeTab].toLowerCase()} has been submitted. Our team will respond within 24–48 hours via your preferred contact method.</p>
          <div className="card p-6 text-left mb-8">
            <h3 className="font-bold text-gray-900 mb-4">What happens next?</h3>
            <ol className="space-y-3 text-sm text-gray-600">
              {['You\'ll receive a confirmation message with a case reference number', 'A member of our support team will review your request within 2 hours', 'We\'ll contact you via your preferred method within 24–48 hours', 'Complex issues may require up to 5 working days to fully resolve'].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-orange-100 text-otb-orange rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>{step}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={handleReset} className="btn-secondary">Submit Another Request</button>
            <Link to="/" className="btn-primary inline-flex items-center justify-center">Back to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-otb-orange to-red-500 pt-12 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Contact & Complaints</h1>
          <p className="text-orange-100 text-lg">We're here to help — select the type of request below</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-6 pb-16">
        <div className="bg-white rounded-2xl shadow-md p-2 mb-6 flex flex-wrap gap-1">
          {FORM_TYPES.map((type, i) => (
            <button key={type} onClick={() => { setActiveTab(i); setErrors({}); }}
              className={`flex-1 min-w-fit px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${activeTab === i ? 'bg-otb-orange text-white shadow-sm' : 'text-gray-600 hover:text-otb-orange hover:bg-orange-50'}`}>
              {type}
            </button>
          ))}
        </div>

        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center"><AlertCircle className="w-5 h-5 text-otb-orange" /></div>
            <div>
              <h2 className="font-extrabold text-gray-900">{FORM_TYPES[activeTab]}</h2>
              <p className="text-xs text-gray-400">All fields marked with * are required</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Full Name *</label>
                <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="John Smith"
                  className={`input-field ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`} />
                {errors.name && <p className="error-msg">{errors.name}</p>}
              </div>
              <div>
                <label className="label">Email Address *</label>
                <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="john@example.com"
                  className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`} />
                {errors.email && <p className="error-msg">{errors.email}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Phone Number *</label>
                <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+44 7700 000000"
                  className={`input-field ${errors.phone ? 'border-red-400 focus:ring-red-400' : ''}`} />
                {errors.phone && <p className="error-msg">{errors.phone}</p>}
              </div>
              <div>
                <label className="label">Booking Reference *</label>
                <input type="text" value={form.bookingRef} onChange={(e) => update('bookingRef', e.target.value)} placeholder="OTB1234567"
                  className={`input-field ${errors.bookingRef ? 'border-red-400 focus:ring-red-400' : ''}`} />
                {errors.bookingRef && <p className="error-msg">{errors.bookingRef}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="label">Travel Date *</label>
                <input type="date" value={form.travelDate} onChange={(e) => update('travelDate', e.target.value)}
                  className={`input-field ${errors.travelDate ? 'border-red-400 focus:ring-red-400' : ''}`} />
                {errors.travelDate && <p className="error-msg">{errors.travelDate}</p>}
              </div>
              <SelectField label="Issue Category *" value={form.issueCategory} onChange={(v) => update('issueCategory', v)} options={ISSUE_CATEGORIES} error={errors.issueCategory} />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <SelectField label="Priority Level *" value={form.priority} onChange={(v) => update('priority', v)} options={['Low', 'Medium', 'High', 'Urgent']} error={errors.priority} />
              <SelectField label="Preferred Contact Method *" value={form.contactMethod} onChange={(v) => update('contactMethod', v)} options={['Email', 'WhatsApp', 'Phone']} error={errors.contactMethod} />
            </div>

            <div>
              <label className="label">Detailed Description * <span className="font-normal text-gray-400 ml-1">(minimum 50 characters)</span></label>
              <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={5}
                placeholder="Please describe your issue in as much detail as possible, including dates, times, names of staff you spoke to, and any reference numbers..."
                className={`input-field resize-none ${errors.description ? 'border-red-400 focus:ring-red-400' : ''}`} />
              <div className="flex justify-between items-center mt-1">
                {errors.description ? <p className="error-msg">{errors.description}</p> : <span />}
                <span className={`text-xs ml-auto ${form.description.length >= 50 ? 'text-green-500' : 'text-gray-400'}`}>{form.description.trim().length}/50</span>
              </div>
            </div>

            <FileUploadZone files={files} onFilesChange={setFiles} />

            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-4 text-center">Choose how you'd like to send your request:</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button type="button" onClick={handleWhatsApp}
                  className="flex-1 flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-150 shadow-md hover:shadow-lg active:scale-[0.98]">
                  <MessageCircle className="w-5 h-5" /> Send via WhatsApp
                </button>
                <button type="button" onClick={handleEmail}
                  className="flex-1 flex items-center justify-center gap-2.5 bg-otb-orange hover:bg-otb-coral text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-150 shadow-md hover:shadow-lg active:scale-[0.98]">
                  <Mail className="w-5 h-5" /> Send via Email
                </button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-3">WhatsApp opens in a new tab. Email opens your mail client. No data is stored on our servers.</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          {[
            { icon: Phone, label: 'Call Us', value: '+447916628641', note: 'Mon–Sun, 8am–10pm', color: 'text-blue-500 bg-blue-50' },
            { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', note: 'Available 24/7', color: 'text-green-500 bg-green-50' },
            { icon: Mail, label: 'Email', value: SUPPORT_EMAIL, note: 'Response in 24–48hrs', color: 'text-otb-orange bg-orange-50' },
          ].map((item) => (
            <div key={item.label} className="card p-5 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">{item.label}</p>
                <p className="text-gray-700 text-sm font-medium">{item.value}</p>
                <p className="text-xs text-gray-400">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
