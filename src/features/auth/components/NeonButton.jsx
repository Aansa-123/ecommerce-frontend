import React from "react";
import { motion } from "framer-motion";

export default function NeonButton({ children, ...props }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.08,
        boxShadow:
          "0 0 20px #ff00ff, 0 0 40px #4936f3, 0 0 60px #00f0ff, 0 0 80px #ff00ff",
      }}
      whileTap={{ scale: 0.95, boxShadow: "0 0 10px #ff00ff" }}
      className="w-full py-3 rounded-xl font-bold text-white shadow-lg neon-button relative overflow-hidden text-lg tracking-wide"
      {...props}
    >
      {/* Glowing overlay animation */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{
          background: "linear-gradient(270deg, #ff00ff, #4936f3, #00f0ff, #ff00ff)",
          backgroundSize: "600% 600%",
          zIndex: 0,
          filter: "blur(15px)",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
