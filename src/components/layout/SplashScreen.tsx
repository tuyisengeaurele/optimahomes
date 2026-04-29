"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useUIStore } from "@/store/useStore";

export default function SplashScreen() {
  const { isSplashDone, setSplashDone } = useUIStore();
  const [show, setShow] = useState(!isSplashDone);

  useEffect(() => {
    if (isSplashDone) return;

    const t = setTimeout(() => {
      setShow(false);
      setSplashDone(true);
    }, 3200);

    return () => clearTimeout(t);
  }, [isSplashDone, setSplashDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "linear-gradient(135deg, #071525 0%, #0D2137 50%, #1244C7 100%)" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white/20"
                initial={{
                  x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
                  y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
                  scale: 0,
                }}
                animate={{
                  y: [null, -100],
                  scale: [0, Math.random() * 2 + 0.5, 0],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: Math.random() * 2 + 2,
                  delay: Math.random() * 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* Logo reveal */}
          <div className="relative flex flex-col items-center">
            {/* Glow ring */}
            <motion.div
              className="absolute w-48 h-48 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(26,86,232,0.4) 0%, transparent 70%)" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1.2], opacity: [0, 0.8, 0.5] }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            />

            {/* Logo */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 150, damping: 15 }}
            >
              <Image
                src="/optimahomeslogo.png"
                alt="OptimaHomes"
                width={140}
                height={140}
                className="object-contain brightness-0 invert drop-shadow-2xl"
                priority
              />
            </motion.div>

            {/* Brand name */}
            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h1 className="text-4xl font-bold text-white tracking-tight">
                Optima<span className="text-[#4A7FF5]">Homes</span>
              </h1>
              <motion.p
                className="text-white/60 text-sm mt-2 tracking-widest uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                Your Trusted Real Estate Partner
              </motion.p>
            </motion.div>

            {/* Loading bar */}
            <motion.div
              className="mt-10 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #1A56E8, #4A7FF5)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, delay: 1, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
