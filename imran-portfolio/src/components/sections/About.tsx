"use client";

import SectionHeading from "@/components/shared/SectionHeading";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading
            title="About Me"
            subtitle="A little about my journey, the work I enjoy, and the values I bring to it."
          />

          <div className="grid lg:grid-cols-3 gap-10 items-start">
            <aside className="border rounded-2xl p-6 bg-card">
              <h3 className="text-2xl font-bold mb-6">Imran Hossain</h3>
              <div className="space-y-4 text-sm">
                <div><p className="font-semibold">Based in</p><p className="text-muted-foreground">Bangladesh</p></div>
                <div><p className="font-semibold">Education</p><p className="text-muted-foreground">MA in English</p></div>
                <div><p className="font-semibold">Professional focus</p><p className="text-muted-foreground">Full-Stack Development</p></div>
                <div><p className="font-semibold">Currently learning</p><p className="text-muted-foreground">Next Level Software Development with AI Engineering — Programming Hero</p></div>
                <div><p className="font-semibold">Career interest</p><p className="text-muted-foreground">Junior Full-Stack Developer / Software Developer</p></div>
                <div><p className="font-semibold">Availability</p><p className="text-green-600">Open to opportunities</p></div>
              </div>
            </aside>

            {/* <div className="lg:col-span-2 space-y-6 text-muted-foreground leading-8">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">My programming journey</h3>
                <p>
                  My path into software development has been shaped by curiosity, persistence, and a willingness to learn beyond my original academic background. Although my education includes a Master of Arts in English, I became increasingly interested in how technology works and how digital products can solve practical problems. I began building my programming foundation with HTML, CSS, and JavaScript, then progressed into React, Tailwind CSS, Node.js, Express.js, MongoDB, and Next.js.
                </p>
              </div>
              <p>
                I have strengthened that foundation through structured learning and hands-on work. After completing CSE Fundamentals with Phitron and Programming Hero’s Complete Web Development Course, I started building full-stack applications such as a scholarship management platform, a learning management system, and a community-focused application. I have also worked as a Python programming trainer, which helped me practise explaining technical ideas to learners.
              </p>
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">The work I enjoy</h3>
                <p>
                  I enjoy turning an idea into a useful product: understanding the problem, designing a clear interface, building APIs, working with databases, and connecting everything into a reliable application. I am especially interested in authentication, role-based access control, maintainable backend architecture, performance, and increasingly, practical AI-powered features.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Beyond programming</h3>
                <p>
                  Technology is important to me, but so are kindness and community. I like feeding street dogs and helping them when they are in trouble. It is a small way I try to show care for animals that cannot ask for help themselves. I also value learning from people, sharing knowledge, and contributing to communities—as I did through my volunteer role at BCS ICT Fest 2026.
                </p>
              </div>
              <p>
                I consider myself a curious, responsible, and growth-minded person. I do not expect to know everything; I enjoy asking questions, learning from feedback, and steadily improving the quality of what I build.
              </p>
            </div> */}


            <div className="lg:col-span-2 space-y-6 text-muted-foreground leading-8">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">My programming journey</h3>
                <p>
                  My path into software development has been shaped by curiosity, persistence, and a willingness to learn beyond my original academic background. Although my education includes a Master of Arts in English, I became increasingly interested in how technology works and how digital products can solve practical problems. I began building my programming foundation with HTML, CSS, and JavaScript, then progressed into React, Tailwind CSS, Node.js, Express.js, MongoDB, and Next.js.
                </p>
              </div>
              <p>
                I have strengthened that foundation through structured learning and hands-on work. After completing CSE Fundamentals with Phitron, I also completed a 160-hour Machine Learning Professional training program under the Bangladesh Hi-Tech Park Authority (January–May 2025). That training introduced me to machine learning algorithms, model evaluation, deep learning, neural networks, natural language processing, and model deployment. I then completed Programming Hero’s Complete Web Development Course and started building full-stack applications such as a scholarship management platform, a learning management system, and a community-focused application. I have also worked as a Python programming trainer, which helped me practise explaining technical ideas to learners.
              </p>
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">The work I enjoy</h3>
                <p>
                  I enjoy turning an idea into a useful product: understanding the problem, designing a clear interface, building APIs, working with databases, and connecting everything into a reliable application. I am especially interested in authentication, role-based access control, maintainable backend architecture, performance, and increasingly, practical AI-powered features.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Beyond programming</h3>
                <p>
                  Technology is important to me, but so are kindness and community. I like feeding street dogs and helping them when they are in trouble. It is a small way I try to show care for animals that cannot ask for help themselves. I also value learning from people, sharing knowledge, and contributing to communities—as I did through my volunteer role at BCS ICT Fest 2026.
                </p>
              </div>
              <p>
                I consider myself a curious, responsible, and growth-minded person. I do not expect to know everything; I enjoy asking questions, learning from feedback, and steadily improving the quality of what I build.
              </p>
            </div>



          </div>

          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {[
              ["What motivates me", "Solving real problems and making useful, accessible digital experiences."],
              ["How I work", "With curiosity, patience, collaboration, and attention to maintainable solutions."],
              ["What matters to me", "Continuous learning, sharing knowledge, and showing compassion beyond technology."],
            ].map(([title, description]) => (
              <div key={title} className="border rounded-xl p-5">
                <h4 className="font-semibold">{title}</h4>
                <p className="text-muted-foreground mt-2 text-sm leading-7">{description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
