"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { signupSchema, type SignupInput } from "@/lib/validations/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { User, Mail, Lock, Eye, EyeOff, Chrome, CheckCircle } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupInput) => {
    setError("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
    });

    if (!res.ok) {
      const body = await res.json();
      setError(body.error ?? "Registration failed. Please try again.");
      return;
    }

    await signIn("credentials", { email: data.email, password: data.password, redirect: false });
    router.push("/dashboard");
    router.refresh();
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  const perks = [
    "Save your favorite properties",
    "Track your inquiries",
    "Get personalized recommendations",
    "Early access to new listings",
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative items-center justify-center p-12">
        <div className="text-white max-w-md">
          <Image src="/optimahomeslogo.png" alt="OptimaHomes" width={80} height={80} className="mb-6 brightness-0 invert" />
          <h2 className="text-3xl font-bold mb-4">Join OptimaHomes</h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Create your free account and unlock Rwanda&apos;s finest property marketplace.
          </p>
          <ul className="space-y-3">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-white/80">
                <CheckCircle className="w-5 h-5 text-[var(--royal-light)] shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[var(--surface)]">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-[var(--radius-2xl)] p-8 shadow-[var(--shadow-lg)]">
            <div className="text-center mb-8">
              <Link href="/" className="lg:hidden inline-block mb-4">
                <Image src="/optimahomeslogo.png" alt="OptimaHomes" width={48} height={48} />
              </Link>
              <h1 className="text-2xl font-bold text-[var(--navy)]">Create Account</h1>
              <p className="text-sm text-[var(--gray-500)] mt-1">Join thousands of property seekers</p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full mb-6"
              loading={googleLoading}
              leftIcon={<Chrome className="w-4 h-4" />}
              onClick={handleGoogle}
            >
              Sign up with Google
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--border)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-[var(--gray-400)]">or register with email</span>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-[var(--radius)] px-4 py-3 text-sm mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                leftIcon={<User className="w-4 h-4" />}
                error={errors.name?.message}
                {...register("name")}
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                leftIcon={<Mail className="w-4 h-4" />}
                error={errors.email?.message}
                {...register("email")}
              />
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 characters"
                leftIcon={<Lock className="w-4 h-4" />}
                rightIcon={
                  <button type="button" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                error={errors.password?.message}
                {...register("password")}
              />
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Re-enter your password"
                leftIcon={<Lock className="w-4 h-4" />}
                error={errors.confirmPassword?.message}
                {...register("confirmPassword")}
              />

              <p className="text-xs text-[var(--gray-400)]">
                By creating an account, you agree to our{" "}
                <Link href="/terms" className="text-[var(--royal)] hover:underline">Terms</Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-[var(--royal)] hover:underline">Privacy Policy</Link>.
              </p>

              <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
                Create Account
              </Button>
            </form>

            <p className="text-center text-sm text-[var(--gray-500)] mt-6">
              Already have an account?{" "}
              <Link href="/login" className="text-[var(--royal)] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
