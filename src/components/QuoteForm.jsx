import { useState, useRef } from 'react';
import { ArrowRight, ArrowLeft, Check, Upload, Phone, Mail, MapPin, Clock, DollarSign } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useReveal } from '@/hooks/useReveal';

const PROJECT_TYPES = [
  'Bathroom Remodel', 'Custom Shower', 'Kitchen Backsplash', 'Flooring',
  'Fireplace Surround', 'Countertops', 'Stone Installation', 'Commercial', 'Repairs & Renovations', 'Other'
];
const BUDGETS = ['Under $5,000', '$5,000–$15,000', '$15,000–$30,000', '$30,000–$50,000', '$50,000+'];
const TIMELINES = ['ASAP', '1–3 Months', '3–6 Months', '6+ Months', 'Flexible'];

export default function QuoteForm() {
  const { ref, inView } = useReveal();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', project_address: '',
    project_type: '', budget: '', timeline: '', message: '', photo_urls: []
  });
  const [photos, setPhotos] = useState([]);
  const budgetRef = useRef(null);
  const timelineRef = useRef(null);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 1) return form.name && form.phone && form.email;
    if (step === 2) return form.project_type && form.project_address;
    return true;
  };

  const handlePhotos = async (files) => {
  const arr = Array.from(files).slice(0, 6);
  setPhotos((p) => [...p, ...arr]);
};

  const submit = async () => {
  setSubmitting(true);

  try {
    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      project_address: form.project_address,
      project_type: form.project_type,
      budget: budgetRef.current?.value || form.budget,
      timeline: timelineRef.current?.value || form.timeline,
      message: form.message,
    };

    const response = await fetch("https://formspree.io/f/mqerbppr", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Form submission failed");
    }

    setDone(true);

    toast({
      title: "Estimate request received!",
      description: "We will be in touch within one business day.",
    });

  } catch (e) {
    toast({
      title: "Something went wrong",
      description: "Please call us at (720) 839-3156.",
      variant: "destructive",
    });
  } finally {
    setSubmitting(false);
  }
};
  body: JSON.stringify(payload),
});

if (!response.ok) throw new Error("Failed");
      setDone(true);
      toast({ title: 'Estimate request received!', description: 'We will be in touch within one business day.' });
    } catch (e) {
      toast({ title: 'Something went wrong', description: 'Please call us at (720) 839-3156.', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="quote" className="bg-basalt py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 stone-texture opacity-50" />
      <div ref={ref} className={`relative max-w-4xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="text-center mb-12">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">The Blueprint Intake</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-4">
            Request a Free Estimate
          </h2>
          <p className="text-fog/60 max-w-xl mx-auto">Tell us about your project. The more detail you share, the more precise your estimate.</p>
        </div>

        {done ? (
          <div className="bg-card border border-ochre/30 p-10 sm:p-14 text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-ochre text-basalt rounded-full animate-etch">
              <Check size={40} strokeWidth={2.5} />
            </div>
            <h3 className="font-display font-bold text-fog text-2xl mb-3">Request Received</h3>
            <p className="text-fog/65 mb-6 max-w-md mx-auto">
              Thank you, {form.name.split(' ')[0]}. Your estimate request is in. A member of our team will reach out within one business day.
            </p>
            <a href="tel:+13035550199" className="inline-flex items-center gap-2 text-ochre font-display text-sm uppercase tracking-widest hover:underline">
              <Phone size={15} /> Or call (720) 839-3156
            </a>
          </div>
        ) : (
          <div className="bg-card border border-white/10">
            {/* progress steps */}
            <div className="flex border-b border-white/10">
              {['Contact', 'Project', 'Details'].map((label, i) => (
                <div key={label} className={`flex-1 py-4 text-center text-xs font-display uppercase tracking-widest transition-colors ${
                  step === i + 1 ? 'text-ochre border-b-2 border-ochre' : step > i + 1 ? 'text-fog/50' : 'text-fog/30'
                }`}>
                  <span className="inline-flex items-center justify-center w-6 h-6 mr-2 border border-current rounded-full text-[10px]">
                    {step > i + 1 ? <Check size={11} /> : i + 1}
                  </span>
                  {label}
                </div>
              ))}
            </div>

            <div className="p-6 sm:p-10">
              {step === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full Name" icon={MapPin}>
                      <input value={form.name} onChange={(e) => set('name', e.target.value)} className="quote-input" placeholder="Jane Doe" />
                    </Field>
                    <Field label="Phone" icon={Phone}>
                      <input value={form.phone} onChange={(e) => set('phone', e.target.value)} type="tel" className="quote-input" placeholder="(720) 839-3156" />
                    </Field>
                  </div>
                  <Field label="Email" icon={Mail}>
                    <input value={form.email} onChange={(e) => set('email', e.target.value)} type="email" className="quote-input" placeholder="jane@email.com" />
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <p className="text-xs font-display uppercase tracking-widest text-fog/50 mb-3">Project Type</p>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((t) => (
                        <button key={t} type="button" onClick={() => set('project_type', t)}
                          className={`px-4 py-2.5 text-sm border transition-all ${
                            form.project_type === t ? 'bg-ochre text-basalt border-ochre' : 'border-white/15 text-fog/70 hover:border-ochre/50'
                          }`}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <Field label="Project Address" icon={MapPin}>
                    <input value={form.project_address} onChange={(e) => set('project_address', e.target.value)} className="quote-input" placeholder="123 Main St, Denver, CO" />
                  </Field>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-display uppercase tracking-widest text-fog/50 mb-3 flex items-center gap-1"><DollarSign size={12} /> Budget</p>
                      <select key="quote-budget" ref={budgetRef} defaultValue={form.budget} onChange={(e) => set('budget', e.target.value)} className="quote-input">
                        <option value="">Select range</option>
                        {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div>
                      <p className="text-xs font-display uppercase tracking-widest text-fog/50 mb-3 flex items-center gap-1"><Clock size={12} /> Timeline</p>
                      <select key="quote-timeline" ref={timelineRef} defaultValue={form.timeline} onChange={(e) => set('timeline', e.target.value)} className="quote-input">
                        <option value="">Select timeline</option>
                        {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-display uppercase tracking-widest text-fog/50 mb-3">Project Details</p>
                    <textarea key="quote-message" value={form.message} onChange={(e) => set('message', e.target.value)} rows={4} className="quote-input resize-none" placeholder="Tell us about your vision, materials, square footage, or any specifics..." />
                  </div>
                  <div>
                    <p className="text-xs font-display uppercase tracking-widest text-fog/50 mb-3">Upload Project Photos</p>
                    <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-white/20 p-8 cursor-pointer hover:border-ochre/50 transition-colors">
                      <Upload size={24} className="text-fog/40" />
                      <span className="text-sm text-fog/60">{photos.length ? `${photos.length} photo(s) attached` : 'Click to upload (up to 6)'}</span>
                      <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && handlePhotos(e.target.files)} />
                    </label>
                  </div>
                </div>
              )}

              {/* nav */}
              <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
                {step > 1 ? (
                  <button onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-2 text-fog/60 hover:text-fog text-sm font-display uppercase tracking-widest transition-colors">
                    <ArrowLeft size={16} /> Back
                  </button>
                ) : <span />}
                {step < 3 ? (
                  <button onClick={() => canNext() && setStep((s) => s + 1)} disabled={!canNext()}
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-ochre text-basalt font-display font-bold text-sm uppercase tracking-widest disabled:opacity-30 disabled:cursor-not-allowed hover:bg-ochre/85 transition-all">
                    Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button onClick={submit} disabled={submitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-ochre text-basalt font-display font-bold text-sm uppercase tracking-widest disabled:opacity-50 hover:bg-ochre/85 transition-all">
                    {submitting ? 'Submitting...' : 'Request Free Estimate'} <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="text-xs font-display uppercase tracking-widest text-fog/50 mb-3 flex items-center gap-1.5">
        {Icon && <Icon size={12} />} {label}
      </label>
      {children}
    </div>
  );
}