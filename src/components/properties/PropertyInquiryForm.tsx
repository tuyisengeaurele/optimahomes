"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inquirySchema, type InquiryInput } from "@/lib/validations/property";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

interface Props {
  propertyId: string;
  propertyTitle: string;
  user: { name?: string | null; email?: string | null } | null;
}

export default function PropertyInquiryForm({ propertyId, propertyTitle, user }: Props) {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      propertyId,
      name: user?.name ?? "",
      email: user?.email ?? "",
      message: `Hello, I am interested in the property "${propertyTitle}". Please contact me with more details.`,
    },
  });

  const onSubmit = async (data: InquiryInput) => {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setSent(true);
      reset();
    }
  };

  if (sent) {
    return (
      <div className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)] text-center">
        <CheckCircle className="w-12 h-12 text-[var(--success)] mx-auto mb-3" />
        <h3 className="font-bold text-[var(--navy)] mb-1">Inquiry Sent!</h3>
        <p className="text-sm text-[var(--gray-500)]">
          We&apos;ll get back to you shortly regarding this property.
        </p>
        <button onClick={() => setSent(false)} className="mt-4 text-sm text-[var(--royal)] hover:underline">
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
      <h3 className="font-bold text-[var(--navy)] mb-4">Send an Inquiry</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Input label="Your Name" error={errors.name?.message} {...register("name")} />
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Phone (optional)" type="tel" {...register("phone")} />
        <div>
          <label className="block text-sm font-medium text-[var(--gray-700)] mb-1.5">Message</label>
          <textarea
            {...register("message")}
            rows={4}
            className="w-full px-4 py-3 bg-white border-[1.5px] border-[var(--border)] rounded-[var(--radius)] text-sm text-[var(--foreground)] placeholder:text-[var(--gray-400)] resize-none focus:outline-none focus:border-[var(--royal)] focus:shadow-[0_0_0_3px_rgba(26,86,232,0.12)] transition-all"
          />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
        </div>
        <input type="hidden" {...register("propertyId")} />
        <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
          Send Inquiry
        </Button>
      </form>
    </div>
  );
}
