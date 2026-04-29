"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSubmittedEmail(data.email);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--surface)] p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-[var(--radius-2xl)] p-8 shadow-[var(--shadow-lg)]">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-4">
              <Image src="/optimahomeslogo.png" alt="OptimaHomes" width={48} height={48} />
            </Link>

            {sent ? (
              <>
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h1 className="text-2xl font-bold text-[var(--navy)]">Check Your Email</h1>
                <p className="text-sm text-[var(--gray-500)] mt-2">
                  We&apos;ve sent a reset link to <strong>{submittedEmail}</strong>. Check your inbox.
                </p>
                <div className="mt-6 space-y-3">
                  <Button variant="outline" size="lg" className="w-full" onClick={() => setSent(false)}>
                    Try a different email
                  </Button>
                  <Link href="/login">
                    <Button variant="ghost" size="lg" className="w-full" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                      Back to Sign In
                    </Button>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-bold text-[var(--navy)]">Forgot Password?</h1>
                <p className="text-sm text-[var(--gray-500)] mt-1">
                  Enter your email and we&apos;ll send you a reset link.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 text-left">
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    leftIcon={<Mail className="w-4 h-4" />}
                    error={errors.email?.message}
                    {...register("email")}
                  />
                  <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
                    Send Reset Link
                  </Button>
                </form>

                <Link href="/login" className="mt-5 flex items-center justify-center gap-1.5 text-sm text-[var(--gray-500)] hover:text-[var(--royal)] transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
