import { useState } from "react";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useReveal } from "@/hooks/useReveal";

const PROJECT_TYPES = [
  "Bathroom Remodel",
  "Custom Shower",
  "Kitchen Backsplash",
  "Flooring",
  "Fireplace Surround",
  "Countertops",
  "Stone Installation",
  "Commercial",
  "Repairs & Renovations",
  "Other",
];

const BUDGETS = [
  "Under $5,000",
  "$5,000–$15,000",
  "$15,000–$30,000",
  "$30,000–$50,000",
  "$50,000+",
];

const TIMELINES = [
  "ASAP",
  "1–3 Months",
  "3–6 Months",
  "6+ Months",
  "Flexible",
];

export default function QuoteForm() {
  const { ref, inView } = useReveal();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    project_address: "",
    project_type: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const update = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const canNext = () => {
    if (step === 1) {
      return form.name && form.phone && form.email;
    }

    if (step === 2) {
      return form.project_type && form.project_address;
    }

    return true;
  };

  const submit = async () => {
    setSubmitting(true);

    try {
      const response = await fetch(
        "https://formspree.io/f/mqerbppr",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            project_address: form.project_address,
            project_type: form.project_type,
            budget: form.budget,
            timeline: form.timeline,
            message: form.message,

            _subject:
              "New AK Tile and Stone Estimate Request",

            _replyto: form.email,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.log(result);
        throw new Error("Formspree failed");
      }

      setDone(true);

      toast({
        title: "Estimate request received!",
        description:
          "We will be in touch within one business day.",
      });

    } catch (error) {
      console.error(error);

      toast({
        title: "Something went wrong",
        description:
          "Please call us at (720) 839-3156.",
        variant: "destructive",
      });

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      className="bg-basalt py-24 relative overflow-hidden"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-5 reveal ${
          inView ? "in-view" : ""
        }`}
      >

        <div className="text-center mb-12">
          <h2 className="text-fog text-4xl font-bold">
            Request a Free Estimate
          </h2>

          <p className="text-fog/60 mt-4">
            Tell us about your project.
          </p>
        </div>


        {done ? (

          <div className="bg-card p-10 text-center">

            <Check
              size={50}
              className="mx-auto text-ochre"
            />

            <h3 className="text-fog text-2xl mt-5">
              Request Received
            </h3>

            <p className="text-fog/60 mt-3">
              Thank you {form.name}. We will contact you soon.
            </p>

          </div>

        ) : (

          <div className="bg-card p-8">


            {step === 1 && (
              <div className="space-y-5">

                <input
                  className="quote-input"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e)=>
                    update("name", e.target.value)
                  }
                />

                <input
                  className="quote-input"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e)=>
                    update("phone", e.target.value)
                  }
                />

                <input
                  className="quote-input"
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e)=>
                    update("email", e.target.value)
                  }
                />

              </div>
            )}


            {step === 2 && (

              <div className="space-y-5">

                <div className="flex flex-wrap gap-2">

                  {PROJECT_TYPES.map((type)=>(

                    <button
                      key={type}
                      onClick={() =>
                        update("project_type", type)
                      }
                      className="border p-2 text-fog"
                    >
                      {type}
                    </button>

                  ))}

                </div>


                <input
                  className="quote-input"
                  placeholder="Project Address"
                  value={form.project_address}
                  onChange={(e)=>
                    update(
                      "project_address",
                      e.target.value
                    )
                  }
                />

              </div>

            )}


            {step === 3 && (

              <div className="space-y-5">

                <select
                  className="quote-input"
                  value={form.budget}
                  onChange={(e)=>
                    update("budget", e.target.value)
                  }
                >

                  <option value="">
                    Budget
                  </option>

                  {BUDGETS.map((b)=>(

                    <option key={b}>
                      {b}
                    </option>

                  ))}

                </select>


                <select
                  className="quote-input"
                  value={form.timeline}
                  onChange={(e)=>
                    update("timeline", e.target.value)
                  }
                >

                  <option value="">
                    Timeline
                  </option>

                  {TIMELINES.map((t)=>(

                    <option key={t}>
                      {t}
                    </option>

                  ))}

                </select>


                <textarea
                  className="quote-input"
                  rows="5"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e)=>
                    update("message", e.target.value)
                  }
                />

              </div>

            )}


            <div className="flex justify-between mt-8">

              {step > 1 ? (

                <button
                  onClick={() =>
                    setStep(step - 1)
                  }
                  className="text-fog"
                >
                  <ArrowLeft /> Back
                </button>

              ) : (

                <span />

              )}


              {step < 3 ? (

                <button
                  disabled={!canNext()}
                  onClick={() =>
                    setStep(step + 1)
                  }
                  className="bg-ochre px-6 py-3"
                >
                  Continue <ArrowRight />
                </button>

              ) : (

                <button
                  disabled={submitting}
                  onClick={submit}
                  className="bg-ochre px-6 py-3"
                >
                  {submitting
                    ? "Sending..."
                    : "Request Estimate"}
                </button>

              )}

            </div>

          </div>

        )}

      </div>
    </section>
  );
}