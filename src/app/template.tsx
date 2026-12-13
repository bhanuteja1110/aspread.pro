"use client";

import React from "react";
import { motion } from "framer-motion";
import { LUXURY_EASE } from "@/components/motion/luxury-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}
