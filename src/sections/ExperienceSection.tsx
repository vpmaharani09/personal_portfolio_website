"use client";

import { SectionHeader } from "@/components/SectionHeader";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Senior Mobile Developer",
    company: "IDStar Cipta Teknologi (Assigned to PT Bank KB Indonesia)",
    date: "Sep 2026 - Present",
    descriptions: [
      "Develop and maintain Flutter mobile banking features for Android and iOS, including UI/UX changes, business logic and API integration.",
      // "Implement SSL pinning, eKYC and secure storage to protect users and application data in KBstar Mobile Banking.",
      "Apply Eversafe for root/jailbreak detection and obfuscation, and implement and evaluate Apple App Attest and Google Play Integrity.",
      "Replaced third-party biometric authentication in KBstar with a native biometric implementation.",
      "Collaborate with QA, Backend Engineers and cross-functional teams to deliver stable and secure banking features.",
    ],
  },
  {
    title: "Lead Mobile Developer (Previously Senior Mobile Developer)",
    company: "PT APP Digi Indonesia",
    date: "Nov 2024 - Sep 2026",
    descriptions: [
      "Led development of a social gaming platform for Mobile Legends, PUBG, Free Fire and other titles, building booking, instant orders, audio rooms, chat, voice calls and virtual gifting.",
      "Built CI/CD pipelines with GitHub Actions and Fastlane, cutting release time to QA via Firebase App Distribution from 90 minutes to 30 minutes.",
      "Reduced average bug resolution time from 2 days to 5 hours with Crashlytics and Sentry crash tracking and alerting.",
      "Mentored 4 developers, conducted code reviews and established development standards for code quality and application stability.",
      "Earned promotion from Senior to Lead Mobile Developer based on technical ownership and leadership.",
    ],
  },
  {
    title: "Mobile Developer",
    company: "Mandaya Royal Hospital Puri",
    date: "Nov 2021 - Nov 2024",
    descriptions: [
      "Developed hospital service applications for doctor appointments, CT Scan, MRI and laboratory bookings, drive-thru swab testing and digital queues.",
      "Led end-to-end development of new features, including a complete redesign of the appointment booking flow and user interface.",
      "Built a real-time digital queue system with Firebase Firestore and a dedicated Flutter application for hospital TV displays.",
      "Fixed lag on the hospital queue TV display by adjusting the UI and reducing widgets that used opacity.",
      "Used Codemagic for mobile CI/CD in a high-traffic healthcare environment.",
    ],
  },
];

const transition = { duration: 1, staggerChildren: 0.2 };

const fadeVariant = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition },
};

const slideLeft = {
  initial: { x: -60, opacity: 0 },
  animate: { x: 0, opacity: 1, transition },
};

const slideRight = {
  initial: { x: 60, opacity: 0 },
  animate: { x: 0, opacity: 1, transition },
};

export default function ExperienceSection() {
  return (
    <div className="text-white py-16 lg:py-24 px-6 lg:px-20" id="experiences">
      <div className="mb-20">
        <SectionHeader
          eyebrow="WHAT I HAVE DONE SO FAR"
          title="Work Experiences"
        />
      </div>
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-6 lg:left-1/2 transform lg:-translate-x-1/2 w-1 bg-gray-700 z-0" />

        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            variants={idx % 2 === 0 ? slideLeft : slideRight}
            initial="initial"
            whileInView="animate"
            className={`relative mb-20 flex flex-row items-start ${
              idx % 2 === 0 ? "lg:flex-row-reverse" : ""
            }`}
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              variants={fadeVariant}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              className="absolute top-0 left-6 lg:left-1/2 transFform -translate-x-1/2 w-6 h-6 bg-[#1D1D29] rounded-full border-4 border-white z-10"
            />

            <div
              className={`w-full lg:w-1/2 pl-16 lg:px-6 ${
                idx % 2 === 0 ? "lg:pl-12" : "lg:pr-12"
              } mt-8 lg:mt-0 relative z-10`}
            >
              <p className="text-sm text-gray-400 mb-1">{exp.date}</p>
              <h2 className="text-lg md:text-xl font-bold">{exp.title}</h2>
              <p className="text-gray-300 mb-4 text-sm md:text-base">
                {exp.company}
              </p>
              <ul className="space-y-2 text-white pl-5 list-disc marker:text-white">
                {exp.descriptions.map((desc, i) => (
                  <li
                    key={i}
                    className="leading-relaxed text-justify text-sm md:text-base"
                  >
                    {desc}
                  </li>
                ))}
              </ul>
            </div>

            {/* <div className="hidden md:flex md:w-1/2" /> */}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
