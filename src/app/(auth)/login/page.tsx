"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, Lock, Eye, EyeOff, Chrome } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setError("");
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid email or password. Please try again.");
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative items-center justify-center p-12">
        <div className="text-white text-center max-w-md">
          <Image src="/optimahomeslogo.png" alt="OptimaHomes" width={80} height={80} className="mx-auto mb-6 brightness-0 invert" />
          <h2 className="text-3xl font-bold mb-4">Welcome Back</h2>
          <p className="text-white/70 leading-relaxed">
            Sign in to access your saved properties, inquiries, and personalized recommendations.
          </p>
        </div>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[var(--surface)]">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-[var(--radius-2xl)] p-8 shadow-[var(--shadow-lg)]">
            <div className="text-center mb-8">
              <Link href="/" className="lg:hidden inline-block mb-4">
                <Image src="/optimahomeslogo.png" alt="OptimaHomes" width={48} height={48} />
              </Link>
              <h1 className="text-2xl font-bold text-[var(--navy)]">Sign In</h1>
              <p className="text-sm text-[var(--gray-500)] mt-1">Access your OptimaHomes account</p>
            </div>

            {/* Google */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full mb-6"
              loading={googleLoading}
              leftIcon={<Chrome className="w-4 h-4" />}
              onClick={handleGoogle}
            >
              Continue with Google
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--border)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-[var(--gray-400)]">or sign in with email</span>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-[var(--radius)] px-4 py-3 text-sm mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                placeholder="Your password"
                leftIcon={<Lock className="w-4 h-4" />}
                rightIcon={
                  <button type="button" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                error={errors.password?.message}
                {...register("password")}
              />

              <div className="flex justify-end">
                <Link href="/forgot-password" className="text-sm text-[var(--royal)] hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
                Sign In
              </Button>
            </form>

            <p className="text-center text-sm text-[var(--gray-500)] mt-6">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-[var(--royal)] font-semibold hover:underline">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
