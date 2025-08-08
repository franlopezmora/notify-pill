"use client";
import { X } from "lucide-react";
import { motion } from "framer-motion";

export default function NotificationPill({ text, onClose }) {
  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="ml-4 flex items-center bg-red-600 text-white rounded-full px-4 py-2 shadow-lg border border-black"
    >
      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border border-black mr-2">
        <span className="text-sm font-semibold">N</span>
      </div>

      <span className="text-sm font-medium">{text}</span>

      <button
        onClick={onClose}
        className="ml-3 text-white/80 hover:text-white transition"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}
