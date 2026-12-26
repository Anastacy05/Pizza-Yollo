"use client";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
export default function Modal({ titre, fermer, children }: { titre: string; fermer: () => void; children: React.ReactNode }) {
  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 grid place-items-center bg-braise/70 p-4">
      <motion.div role="dialog" aria-modal="true" aria-label={titre} initial={{ y: 200, scale: 0.8 }} animate={{ y: 0, scale: 1 }} className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-8 text-braise">
        <button type="button" onClick={fermer} aria-label="Fermer" className="absolute right-5 top-4 text-3xl">×</button>
        <h2 className="mb-6 text-3xl italic">{titre}</h2>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}
