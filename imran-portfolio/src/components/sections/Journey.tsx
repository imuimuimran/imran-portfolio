"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

const journey = [
  { year: "2022–2023", title: "Computer Science Foundations", description: "Completed CSE Fundamentals with Phitron, building a foundation in programming, data structures, algorithms, and problem-solving." },
  { year: "2024", title: "Python Training Experience", description: "Worked as a Python Programming Trainer in the School of Future training initiative." },
  { year: "2025", title: "Machine Learning Professional Training", description: "Completed a 160-hour training program on 4IR Technology under the Bangladesh Hi-Tech Park Authority, covering machine learning algorithms, model evaluation, deep learning, neural networks, NLP, reinforcement learning, and model deployment, alongside professional soft-skills training." },
  { year: "2024–2026", title: "Full-Stack Web Development", description: "Completed Programming Hero’s Complete Web Development Course and built projects with React, Node.js, Express.js, MongoDB, and Next.js." },
  { year: "2026", title: "AI Workflows & Agents", description: "Completed the AI Workflows & Agents programme from Grameenphone Academy." },
  { year: "2026–Present", title: "Next Level Software Development with AI Engineering", description: "Currently pursuing Programming Hero’s advanced course to deepen my skills in full-stack engineering, databases, AI engineering, and production practices." },
];

export default function Journey() {
  return (
    <section id="journey" className="py-24"> 
      <div className="section-container">
        <SectionHeading title="My Learning Journey" subtitle="A timeline of learning, teaching, building, and growing." />
        <div className="max-w-4xl mx-auto space-y-6">
          {journey.map((item) => (
            <motion.article key={item.title} whileHover={{ y: -3 }} className="border rounded-xl p-6">
              <span className="text-blue-600 font-bold">{item.year}</span>
              <h3 className="text-xl font-semibold mt-2">{item.title}</h3>
              <p className="text-muted-foreground mt-2 leading-7">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
