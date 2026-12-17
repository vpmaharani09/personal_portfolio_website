"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { FiMaximize2 } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import type { Project } from "@/data/projects";

export const ProjectGallery = ({
  gallery,
}: {
  gallery: Project["gallery"];
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? gallery[activeIndex] : null;
  const close = useCallback(() => setActiveIndex(null), []);

  // Keyboard navigation and scroll lock while the lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") {
        setActiveIndex((i) => (i === null ? i : (i + 1) % gallery.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((i) =>
          i === null ? i : (i - 1 + gallery.length) % gallery.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, gallery.length, close]);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {gallery.map((item, index) => (
          <motion.button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative block w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-black-200 text-left transition-colors duration-300 hover:border-white/[0.25] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-100/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black-100/70 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <FiMaximize2 size={15} />
              </span>
            </div>
            <p className="px-5 py-4 text-sm text-white-100">{item.caption}</p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[6000] flex items-center justify-center bg-black-100/90 p-4 backdrop-blur-md md:p-10"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Tutup"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <IoClose size={22} />
            </button>
            <motion.figure
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-full w-full max-w-5xl"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-white/[0.12]">
                <Image
                  src={active.src}
                  alt={active.caption}
                  fill
                  sizes="90vw"
                  className="object-contain"
                  priority
                />
              </div>
              <figcaption className="mt-4 text-center text-sm text-white-100">
                {active.caption}
                {gallery.length > 1 && (
                  <span className="ml-3 text-white/40">
                    {activeIndex + 1} / {gallery.length}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
