"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import type { ProjectStatus } from "@/data/projects";

const cardVariants = {
  hiddenLeft: { x: -100, opacity: 0 },
  hiddenRight: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 1, staggerChildren: 0.2 },
  },
};

type ProjectCardProps = {
  project: {
    slug: string;
    title: string;
    des: string;
    img: string;
    iconLists: string[];
    status: ProjectStatus;
  };
  index: number;
};

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { slug, title, des, img, iconLists, status } = project;

  return (
    <motion.div
      variants={cardVariants}
      initial={index % 2 === 0 ? "hiddenLeft" : "hiddenRight"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        type: "tween",
        duration: 1.2,
        delay: index * 0.15,
        ease: "easeInOut",
      }}
      className="lg:min-h-[32.5rem] md:min-h-[30rem] min-h-[30rem] flex items-center justify-center w-[400px] md:w-[400px] lg:w-[400px]"
    >
      <Link
        href={`/projects/${slug}`}
        aria-label={`Lihat detail project ${title}`}
        className="relative group/pin z-50 cursor-pointer block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple"
      >
        <div
          style={{
            perspective: "1000px",
            transform: "rotateX(70deg) translateZ(0deg)",
          }}
          className="absolute left-1/2 top-1/2 ml-[0.09375rem] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            style={{ transform: "translate(-50%,-50%) rotateX(0deg)" }}
            className="absolute left-1/2 top-1/2 flex items-start justify-start overflow-hidden rounded-2xl border border-white/[0.1] p-4 shadow-[0_8px_16px_rgb(0_0_0/0.4)] transition duration-700 group-hover/pin:border-white/[0.2]"
          >
            <div className="relative z-50">
              <div className="relative mb-5 flex h-[35vh] w-[300px] items-center justify-center overflow-hidden md:h-[30vh] md:w-[400px] lg:h-[35vh] lg:w-[400px]">
                <div
                  className="relative h-full w-full overflow-hidden rounded-xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <Image
                    src={img}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 300px, 400px"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/pin:scale-[1.04]"
                  />
                  {status === "On Development" && (
                    <span className="absolute right-3 top-3 rounded-full border border-amber-400/30 bg-black-100/80 px-3 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
                      On Development
                    </span>
                  )}
                </div>
              </div>

              <h3 className="line-clamp-1 text-base font-bold md:text-lg lg:text-xl">
                {title}
              </h3>

              <p
                className="line-clamp-2 text-sm font-light md:text-base lg:font-normal"
                style={{ color: "#BEC1DD", margin: "1vh 0" }}
              >
                {des}
              </p>

              <div className="mb-3 mt-7 flex items-center justify-between">
                <div className="flex items-center justify-between">
                  {iconLists.map((icon, i) => (
                    <div
                      key={icon}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black"
                      style={{ transform: `translateX(-${5 * i + 2}px)` }}
                    >
                      <Image
                        src={icon}
                        alt=""
                        width={24}
                        height={24}
                        className="p-2"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3 text-purple transition-colors group-hover/pin:text-purple/80">
                  <span className="text-sm font-medium md:text-lg lg:text-lg">
                    View Details
                  </span>
                  <FaArrowRight className="text-sm transition-transform duration-300 group-hover/pin:translate-x-1 md:text-base lg:text-base" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
