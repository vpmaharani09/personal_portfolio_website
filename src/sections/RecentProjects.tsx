"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { FaLocationArrow } from "react-icons/fa";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "KBstar - Mobile Banking App",
    des: "PT Bank KB Indonesia's mobile banking app, with SSL pinning, biometrics, eKYC and Eversafe.",
    img: "/kbstar-cover.svg",
    iconLists: ["/flutter.svg", "/dart.svg", "/android.svg", "/ios.svg"],
    link: "https://play.google.com/store/apps/details?id=com.kbBukopin.Kbstar",
  },
  {
    id: 2,
    title: "Notra - AI Personal Finance App",
    des: "An AI-powered finance app with voice input, receipt OCR, budgeting and spending analytics.",
    img: "/notra-cover.svg",
    iconLists: ["/flutter.svg", "/dart.svg", "/firebase.svg"],
    link: "",
  },
  {
    id: 3,
    title: "Michan - Social Gaming App",
    des: "A social gaming platform with real-time chat, voice, audio rooms, booking, payments and virtual gifting.",
    img: "/michan-cover.svg",
    iconLists: [
      "/flutter.svg",
      "/dart.svg",
      "/zg.svg",
      "/stream.svg",
      "/firebase.svg",
      "/android.svg",
      "/ios.svg",
    ],
    link: "https://play.google.com/store/apps/details?id=com.krealogi.michan",
  },
  {
    id: 4,
    title: "Care Dokter - Healthcare App",
    des: "Mandaya Hospital Group's app for appointments, medical bookings and real-time queues.",
    img: "/cover.svg",
    iconLists: [
      "/flutter.svg",
      "/dart.svg",
      "/firebase.svg",
      "/android.svg",
      "/ios.svg",
    ],
    link: "https://caredr.org/mobile",
  },
];

const RecentProjects = () => {
  // Animation variants for cards
  const cardVariants = {
    hiddenLeft: { x: -100, opacity: 0 },
    hiddenRight: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "tween", duration: 0.8, ease: "easeInOut" },
    },
  };
  return (
    <section id="projects">
      <div className="py-16 lg:py-24 md:px-10 px-5">
        <SectionHeader
          eyebrow="A small selection of recent projects"
          title="My Portfolio"
        />
        <div className="flex flex-wrap items-center justify-center p-4 gap-x-20 gap-y-5 mt-10">
          {projects.map(({ id, title, des, img, iconLists, link }, idx) => (
            <motion.div
              key={id}
              variants={cardVariants}
              initial={idx % 2 === 0 ? "hiddenLeft" : "hiddenRight"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                type: "tween",
                duration: 1.2,
                delay: idx * 0.15,
                ease: "easeInOut",
              }}
              className="lg:min-h-[32.5rem] md:min-h-[30rem] min-h-[30rem] flex items-center justify-center w-[400px] md:w-[400px] lg:w-[400px]"
            >
              <div className="relative group/pin z-50  cursor-pointer">
                <div
                  style={{
                    perspective: "1000px",
                    transform: "rotateX(70deg) translateZ(0deg)",
                  }}
                  className="absolute left-1/2 top-1/2 ml-[0.09375rem] -translate-x-1/2 -translate-y-1/2"
                >
                  <div
                    style={{
                      transform: "translate(-50%,-50%) rotateX(0deg)",
                    }}
                    className="absolute left-1/2 p-4 top-1/2  flex justify-start items-start  rounded-2xl  shadow-[0_8px_16px_rgb(0_0_0/0.4)] border border-white/[0.1] group-hover/pin:border-white/[0.2] transition duration-700 overflow-hidden"
                  >
                    <div className="relative z-50">
                      <div className="relative flex items-center justify-center w-[300px] md:w-[400px] lg:w-[400px] overflow-hidden aspect-[1725/1137] mb-5">
                        <div
                          className="relative w-full h-full overflow-hidden rounded-xl"
                          style={{ backgroundColor: "#13162D" }}
                        >
                          <img
                            src={img}
                            alt="bgimg"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <h1 className="font-bold lg:text-xl md:text-lg text-base line-clamp-1">
                        {title}
                      </h1>

                      <p
                        className="md:text-base lg:font-normal font-light text-sm line-clamp-2"
                        style={{
                          color: "#BEC1DD",
                          margin: "1vh 0",
                        }}
                      >
                        {des}
                      </p>

                      <div className="flex items-center justify-between mt-7 mb-3">
                        <div className="flex items-center justify-between">
                          {iconLists.map((icon, index) => (
                            <div
                              key={icon}
                              className="border border-white/[0.2] rounded-full bg-black w-8 h-8 flex justify-center items-center"
                              style={{
                                transform: `translateX(-${5 * index + 2}px)`,
                              }}
                            >
                              <img src={icon} alt="icon" className="p-2" />
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-center items-center">
                          {link && link.trim() !== "" ? (
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                window.open(
                                  link,
                                  "_blank",
                                  "noopener,noreferrer"
                                );
                              }}
                              className="flex lg:text-lg md:text-lg text-sm text-purple hover:text-purple/80 transition-colors cursor-pointer"
                            >
                              Check Live Site
                            </button>
                          ) : (
                            <p className="flex lg:text-lg md:text-lg text-sm text-gray-500 cursor-not-allowed">
                              On Development
                            </p>
                          )}
                          {link && link.trim() !== "" && (
                            <FaLocationArrow
                              className="ms-3 lg:text-lg md:text-lg text-sm"
                              color="#CBACF9"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;
