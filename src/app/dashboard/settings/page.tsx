"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Settings, CheckCircle, Camera } from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().optional(),
  bio: z.string().max(300, "Bio too long").optional(),
});

type ProfileInput = z.infer<typeof profileSchema>;

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [saved, setSaved] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (session?.user) {
      reset({
        name: session.user.name ?? "",
        phone: (session.user as { phone?: string }).phone ?? "",
        bio: (session.user as { bio?: string }).bio ?? "",
      });
    }
  }, [session, reset]);

  const onSubmit = async (data: ProfileInput) => {
    const res = await fetch("/api/users/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      await update({ name: data.name });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[var(--sky)] rounded-xl flex items-center justify-center">
          <Settings className="w-5 h-5 text-[var(--royal)]" />
        </div>
        <h2 className="font-bold text-[var(--navy)]">Profile Settings</h2>
      </div>

      <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-6 shadow-[var(--shadow-sm)]">
        {/* Avatar */}
        <div className="flex items-center gap-5 mb-8 pb-6 border-b border-[var(--border)]">
          <div className="relative">
            {session?.user?.image ? (
              <Image src={session.user.image} alt="Avatar" width={72} height={72} className="rounded-full object-cover ring-2 ring-[var(--royal)]/20" />
            ) : (
              <div className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-[var(--royal)] flex items-center justify-center text-white text-2xl font-bold">
                {session?.user?.name?.[0]?.toUpperCase() ?? "U"}
              </div>
            )}
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-[var(--royal)] rounded-full flex items-center justify-center text-white">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <p className="font-bold text-[var(--navy)]">{session?.user?.name}</p>
            <p className="text-sm text-[var(--gray-500)]">{session?.user?.email}</p>
          </div>
        </div>

        {saved && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-[var(--radius)] px-4 py-3 text-sm mb-4">
            <CheckCircle className="w-4 h-4" />
            Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" error={errors.name?.message} {...register("name")} />
          <Input
            label="Email Address"
            defaultValue={session?.user?.email ?? ""}
            disabled
            className="opacity-60 cursor-not-allowed"
          />
          <Input label="Phone Number" type="tel" placeholder="+250 7XX XXX XXX" {...register("phone")} />
          <div>
            <label className="block text-sm font-medium text-[var(--gray-700)] mb-1.5">Bio (optional)</label>
            <textarea
              {...register("bio")}
              rows={3}
              placeholder="Tell us about yourself..."
              className="w-full px-4 py-3 bg-white border-[1.5px] border-[var(--border)] rounded-[var(--radius)] text-sm resize-none focus:outline-none focus:border-[var(--royal)] transition-all"
            />
            {errors.bio && <p className="mt-1 text-xs text-red-500">{errors.bio.message}</p>}
          </div>
          <Button type="submit" size="lg" loading={isSubmitting}>
            Save Changes
          </Button>
        </form>
      </div>
    </div>
  );
}
