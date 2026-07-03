import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { MapPin, Mail, Phone, MessageCircle, Check } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact BISS Labs — Peenya, Bangalore" },
      {
        name: "description",
        content:
          "Get in touch with BISS Labs' engineering experts. Testing enquiries, custom test systems, calibration and retrofits. testing@biss.in · Peenya, Bangalore.",
      },
      { property: "og:title", content: "Contact BISS Labs — Peenya, Bangalore" },
      { property: "og:description", content: "Testing enquiries · custom rigs · calibration · retrofits." },
    ],
  }),
  component: Contact,
});

const Schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().min(1, "Company is required").max(160),
  email: z.string().trim().email("Enter a valid email").max(255),
  mobile: z.string().trim().min(6, "Enter a valid mobile number").max(32),
  city: z.string().trim().min(1, "City is required").max(120),
  industry: z.string().trim().min(1, "Please choose an industry").max(120),
  subject: z.string().trim().min(2, "Subject is required").max(200),
  message: z.string().trim().min(10, "Please describe your requirement (min 10 chars)").max(4000),
});
type FormValues = z.infer<typeof Schema>;

function Contact() {
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(Schema) });

  const onSubmit = async (values: FormValues) => {
    setStatus("sending");
    try {
      await send({ data: values });
      setStatus("ok");
      reset();
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  };

  return (
    <>
      <section className="bg-paper pt-32 pb-16 md:pt-40">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <SectionHeading
            index="00 / CONTACT"
            eyebrow="Speak with our engineers"
            title={<>Get in touch with our <span className="text-red">engineering experts.</span></>}
          />
        </div>
      </section>

      <section className="border-y border-hairline bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-10">
          {/* Left: info */}
          <div className="space-y-8">
            <div>
              <div className="section-index">01 / LAB</div>
              <div className="mt-3 flex gap-4">
                <MapPin className="size-5 shrink-0 text-red" />
                <div className="text-sm leading-relaxed text-ink">
                  BISS Labs<br />
                  No. 497 E, 14th Cross, 4th Phase,<br />
                  Peenya Industrial Area,<br />
                  Bangalore – 560058, Karnataka, India
                </div>
              </div>
            </div>
            <div className="space-y-4 border-t border-hairline pt-8">
              <a href="mailto:testing@biss.in" className="flex gap-4 hover:text-red">
                <Mail className="size-5 shrink-0 text-red" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">Email</div>
                  <div className="text-sm">testing@biss.in</div>
                </div>
              </a>
              <div className="flex gap-4">
                <Phone className="size-5 shrink-0 text-red" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">Phone</div>
                  <div className="text-sm">TODO: confirm figure</div>
                </div>
              </div>
              <a href="#" className="flex gap-4 hover:text-red">
                <MessageCircle className="size-5 shrink-0 text-red" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">WhatsApp</div>
                  <div className="text-sm">Message us directly</div>
                </div>
              </a>
            </div>

            <div className="mt-10 overflow-hidden border border-hairline">
              <iframe
                title="BISS Labs — Peenya Industrial Area"
                src="https://www.google.com/maps?q=Peenya+Industrial+Area+Bangalore&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit(onSubmit)} className="border border-hairline bg-card p-6 md:p-10">
            <div className="section-index">02 / ENQUIRY</div>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">Tell us about your test.</h3>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Full Name" error={errors.fullName?.message}>
                <input {...register("fullName")} className="input-base" placeholder="Your name" />
              </Field>
              <Field label="Company" error={errors.company?.message}>
                <input {...register("company")} className="input-base" placeholder="Company / organisation" />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input {...register("email")} type="email" className="input-base" placeholder="you@company.com" />
              </Field>
              <Field label="Mobile" error={errors.mobile?.message}>
                <input {...register("mobile")} className="input-base" placeholder="+91 ..." />
              </Field>
              <Field label="City" error={errors.city?.message}>
                <input {...register("city")} className="input-base" placeholder="City" />
              </Field>
              <Field label="Industry" error={errors.industry?.message}>
                <select {...register("industry")} className="input-base" defaultValue="">
                  <option value="" disabled>Select industry</option>
                  {["Automotive", "Aerospace & Defence", "Renewable Energy", "Medical Devices", "Manufacturing", "Research & Academia", "Other"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Subject" error={errors.subject?.message}>
                  <input {...register("subject")} className="input-base" placeholder="What can we help with?" />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Message" error={errors.message?.message}>
                  <textarea {...register("message")} rows={5} className="input-base resize-none" placeholder="Describe your specimen, standards, timelines..." />
                </Field>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-3 bg-ink px-6 py-4 text-sm font-medium text-paper transition-colors hover:bg-red disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>
              {status === "ok" && (
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-red">
                  <Check className="size-4" /> Received — we'll respond within one working day.
                </span>
              )}
              {status === "error" && (
                <span className="font-mono text-xs uppercase tracking-widest text-red">
                  Something went wrong. Please try again or email testing@biss.in.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>

      <style>{`
        .input-base {
          width: 100%;
          background: var(--paper);
          border: 1px solid var(--hairline);
          padding: 12px 14px;
          font-family: var(--font-sans);
          font-size: 14px;
          color: var(--ink);
          transition: border-color 200ms ease, box-shadow 200ms ease;
          border-radius: 2px;
        }
        .input-base:focus {
          outline: none;
          border-color: var(--ink);
          box-shadow: 0 0 0 3px oklch(0.58 0.22 27 / 0.15);
        }
      `}</style>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <span className="mt-1 block text-xs text-red">{error}</span>}
    </label>
  );
}
