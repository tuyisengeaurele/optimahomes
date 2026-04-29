"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactInput = z.infer<typeof contactSchema>;

const contactInfo = [
  { icon: MapPin, title: "Office", value: "KG 541 St, Kacyiru, Kigali, Rwanda" },
  { icon: Phone, title: "Phone", value: "+250 780 605 880", href: "tel:+250780605880" },
  { icon: Mail, title: "Email", value: "info@optimahomes.rw", href: "mailto:info@optimahomes.rw" },
  { icon: Clock, title: "Hours", value: "Mon–Sat: 8AM – 6PM" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Contact form:", data);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      {/* Header */}
      <section className="gradient-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Have a question about a property? Our team is ready to help you every step of the way.
          </p>
        </div>
      </section>

      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <div key={item.title} className="bg-white rounded-[var(--radius-xl)] p-5 border border-[var(--border)] flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--sky)] rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[var(--royal)]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--gray-500)] uppercase tracking-wide mb-0.5">{item.title}</p>
                  {item.href ? (
                    <a href={item.href} className="font-medium text-[var(--navy)] hover:text-[var(--royal)] transition-colors">{item.value}</a>
                  ) : (
                    <p className="font-medium text-[var(--navy)]">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={buildWhatsAppUrl("Hello OptimaHomes, I have a question.", "+250780605880")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white rounded-[var(--radius-xl)] p-5 hover:bg-[#1fa855] transition-colors"
            >
              <MessageCircle className="w-6 h-6 fill-white" />
              <div>
                <p className="font-bold">Chat on WhatsApp</p>
                <p className="text-white/80 text-sm">+250 780 605 880</p>
              </div>
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-[var(--radius-2xl)] p-8 shadow-[var(--shadow)]">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-[var(--success)] mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-[var(--navy)] mb-2">Message Sent!</h2>
                <p className="text-[var(--gray-500)]">We&apos;ll get back to you within 24 hours.</p>
                <Button className="mt-6" onClick={() => setSent(false)}>Send Another</Button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[var(--navy)] mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Full Name" error={errors.name?.message} {...register("name")} />
                    <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
                  </div>
                  <Input label="Subject" error={errors.subject?.message} {...register("subject")} />
                  <div>
                    <label className="block text-sm font-medium text-[var(--gray-700)] mb-1.5">Message</label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 bg-white border-[1.5px] border-[var(--border)] rounded-[var(--radius)] text-sm focus:outline-none focus:border-[var(--royal)] transition-all resize-none"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                  </div>
                  <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
                    Send Message
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
