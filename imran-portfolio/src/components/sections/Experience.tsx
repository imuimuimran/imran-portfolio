"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

const experiences = [
  {
    title: "Event Volunteer — BCS ICT Fest 2026",
    organization: "Bangladesh Computer Society",
    duration: "August 2026 – December 2026",
    description:
      "Contributed to the engagement and preparation activities for BCS ICT Fest 2026, including social media promotion, volunteer outreach, community engagement, recruitment support, and on-site event coordination and participant support.",
    type: "Volunteering",
    certificate: "/certificates/bcs-ict-fest-2026-volunteer.png",
  },
  {
    title: "Python Programming Trainer",
    organization: "Digicon Technologies PLC — School of Future training initiative",
    duration: "March 2024 – May 2024",
    description:
      "Worked as a Python Programming Trainer at Narail Govt. High School under the School of Future initiative. Introduced students to Python programming concepts as part of a training programme delivered across 100 School of Future training centres.",
    type: "Professional experience",
    certificate: "/certificates/python-trainer-digicon.jpg",
  },
  {
    title: "Full-Stack Developer — Independent Projects",
    organization: "Self-directed development",
    duration: "2024 – Present",
    description:
      "Developed practical web applications to strengthen frontend and backend skills, including scholarship management, course management, and community-based platforms. Worked with React, Next.js, Node.js, Express.js, MongoDB, authentication, and role-based application features.",
    type: "Project experience",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="section-container">
        <SectionHeading
          title="Experience & Contributions"
          subtitle="Professional experience, project work, and community involvement."
        />
        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((item) => (
            <motion.article
              key={item.title}
              whileHover={{ y: -3 }}
              className="border rounded-xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-blue-600 font-medium text-sm">{item.duration}</span>
                <span className="text-xs rounded-full border px-3 py-1">{item.type}</span>
              </div>
              <h3 className="text-xl font-bold mt-3">{item.title}</h3>
              <p className="font-medium mt-1">{item.organization}</p>
              <p className="text-muted-foreground mt-3 leading-7">{item.description}</p>
              {"certificate" in item && item.certificate && (
                <a href={item.certificate} target="_blank" rel="noreferrer" className="inline-flex mt-4 text-sm font-medium text-blue-600 hover:underline">
                  View supporting certificate ↗
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
