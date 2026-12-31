/*
 * =====================================================================
 * Portfolio of Mohamed Diaa El-Din Samy
 * CertificateModal Component — Lightbox preview for a certificate with
 * open / download actions. Pass `certificate={null}` to keep it closed.
 * =====================================================================
 */

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiExternalLink, HiX } from "react-icons/hi";
import { FaTrophy, FaFilePdf, FaImage, FaAward } from "react-icons/fa";

export default function CertificateModal({ certificate, onClose }) {
  const isOpen = Boolean(certificate);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const isPdf = certificate?.fileUrl.endsWith(".pdf");
  const FileIcon = isPdf ? FaFilePdf : FaImage;

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${certificate.title} certificate`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-2xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative max-w-3xl w-full bg-[#0a0a12]/95 p-5 sm:p-8 rounded-3xl border border-amber-400/40 shadow-2xl flex flex-col items-center max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center transition-all border border-white/20 hover:scale-110 cursor-pointer"
              aria-label="Close certificate modal"
            >
              <HiX className="text-2xl" />
            </button>

            {/* Modal Header */}
            <div className="text-center mb-5 w-full pr-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                <FaTrophy className="text-yellow-300" />
                <span>{certificate.badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {certificate.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">
                {certificate.subtitle}
              </p>
            </div>

            {/* Certificate Image Frame */}
            <div className="w-full shrink-0 overflow-hidden rounded-2xl border-2 border-amber-400/40 shadow-2xl bg-white p-2 sm:p-3">
              <img
                src={certificate.image}
                alt={certificate.alt}
                className="w-full h-auto max-h-[60vh] object-contain rounded-xl"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 w-full">
              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-brand-400 text-white font-bold text-sm shadow-lg shadow-amber-500/30 hover:scale-105 transition-all cursor-pointer"
              >
                <FileIcon className="text-base text-red-200" />
                <span>{isPdf ? "Open PDF in New Tab" : "Open Full Size"}</span>
                <HiExternalLink className="text-base" />
              </a>

              <a
                href={certificate.fileUrl}
                download={certificate.downloadName}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-800 hover:bg-surface-700 text-gray-200 border border-white/15 text-sm font-semibold transition-all hover:scale-105 cursor-pointer"
              >
                <FaAward className="text-amber-400 text-base" />
                <span>{isPdf ? "Download Certificate PDF" : "Download Certificate"}</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white text-sm font-medium transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
