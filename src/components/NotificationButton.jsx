// src/components/NotificationButton.jsx
"use client";
import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { X } from "lucide-react";

export default function NotificationButton() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  const isActive = count > 0;
  const text = count === 1 ? "1 Issue" : `${count} Issues`;

  const bgClasses = isActive
    ? "bg-gradient-to-b from-red-500 to-red-600"
    : "bg-gradient-to-b from-gray-600 to-gray-700";

  // ---- medir ancho real del contenido ----
  const CIRCLE = 56; // w-14
  const measureRef = useRef(null);
  const [contentW, setContentW] = useState(0);

  useLayoutEffect(() => {
    if (measureRef.current) setContentW(measureRef.current.offsetWidth);
  }, [text]);

  const targetWidth = open && isActive ? CIRCLE + contentW : CIRCLE;

  // ---- mini jump SOLO cuando suben las issues ----
  const bounce = useAnimation();
  const prevCount = useRef(count);

useEffect(() => {
  // saltito solo si la pill está abierta y el count sube
  if (open && count > prevCount.current) {
    bounce.start({
      y: [0, -1, 0],
      scale: [1, 1.03, 1],
      transition: { duration: 0.22, times: [0, 0.45, 1], ease: [0.16, 1, 0.3, 1] },
    });
  }
  prevCount.current = count; // siempre actualizamos el anterior
}, [count, open, bounce]);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <div className="relative">
        {/* Wrapper animado solo cuando sube el count */}
        <motion.div animate={bounce} style={{ willChange: "transform" }}>
          {/* Botón: ancho animado según contenido */}
          <motion.button
            onClick={() => isActive && setOpen(v => !v)}
            initial={false}
            animate={{ width: targetWidth }}
            transition={{
              delay: open && isActive ? 0.08 : 0,
              duration: open ? 0.28 : 0.18,
              ease: open ? [0.16, 1, 0.3, 1] : [0.4, 0, 0.2, 1],
            }}
            className={`relative h-14 rounded-full shadow-lg overflow-hidden text-white flex items-center ${bgClasses}`}
            style={{ willChange: "width" }}
          >
            {/* Anillos (doble borde que sigue la forma) */}
            <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
              <span className="absolute inset-0 rounded-full border-[1.5px] border-black/90" />
              <span className="absolute inset-[3px] rounded-full border border-white/15" />
            </div>

            {/* Bubble translúcido izquierda */}
            <span
              aria-hidden
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 z-10"
            />

            {/* Campana fija */}
            <div className="relative z-20 w-14 h-14 grid place-items-center shrink-0">
              <img
                src="https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/svg/1f514.svg"
                alt="Bell"
                className="w-6 h-6 pointer-events-none select-none"
              />
            </div>

            {/* Contenido visible (opacidad) */}
            <div
              className={`relative z-20 flex items-center whitespace-nowrap ${
                open && isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
              style={{ transition: "opacity 160ms ease" }}
            >
              <span className="text-lg font-semibold mx-3">{text}</span>
              <button
                onClick={(e) => { e.stopPropagation(); setOpen(false); }}
                className="hover:opacity-80 mr-4"
                aria-label="Close"
              >
                <X size={22} />
              </button>
            </div>
          </motion.button>
        </motion.div>

        {/* Badge arriba del borde del círculo */}
        <AnimatePresence>
          {!open && isActive && (
            <motion.div
              key="badge"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { delay: 0.06, duration: 0.18, ease: "easeOut" } }}
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.12, ease: "easeIn" } }}
              className="absolute -top-0 left-[40px] w-5 h-5 bg-white text-red-600 rounded-full
                         border border-black grid place-items-center text-[10px] font-bold z-40"
              style={{ transform: "translateX(-50%)" }}
            >
            </motion.div>
          )}
        </AnimatePresence>

        {/* Medidor oculto para el ancho del contenido */}
        <div
          ref={measureRef}
          className="absolute -z-10 opacity-0 pointer-events-none inline-flex items-center whitespace-nowrap"
        >
          <span className="text-lg font-semibold mx-3">{text}</span>
          <X size={22} className="mr-4" />
        </div>
      </div>

      {/* Controles de prueba */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 flex gap-2">
        <button onClick={() => setCount(c => c + 1)} className="px-3 py-1 bg-blue-500 text-white rounded">
          + Issue
        </button>
        <button onClick={() => { setCount(0); setOpen(false); }} className="px-3 py-1 bg-gray-700 text-white rounded">
          Reset
        </button>
      </div>
    </div>
  );
}
