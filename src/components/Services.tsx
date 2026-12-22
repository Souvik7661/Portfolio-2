import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { InkHeading } from './InkHeading';

const PROCESS_SERVICES = [
  {
    step: '1',
    title: 'Frontend Development',
    description:
      'Create responsive, fast, and modern user interfaces using React, Tailwind CSS, and Framer Motion.',
  },
  {
    step: '2',
    title: 'Backend & API Design',
    description:
      'Design and develop secure REST APIs and database integration using Node.js, Express, Spring Boot, and PostgreSQL.',
  },
  {
    step: '3',
    title: 'Real-Time Solutions',
    description:
      'Develop real-time features like live chat, live tracking, and notifications using WebSockets and MQTT.',
  },
  {
    step: '4',
    title: 'Deployment & Hosting',
    description:
      'Deploy web applications on cloud platforms with custom domain setup and production-ready server configurations.',
  },
];

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-[#FAF8F4] text-[#11131A] relative border-t border-[#E5E2DA] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        <InkHeading
          eyebrow="HOW I WORK"
          title="Design, architect,"
          scriptWord="build, ship."
          className="mb-14"
        />

        {/* 4-Column Numbered Circle Process Grid matching the reel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_SERVICES.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group relative p-6 rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/40 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_24px_rgba(27,37,75,0.04)]"
            >
              <div>
                {/* Numbered Circular Badge matching reel */}
                <div className="w-9 h-9 rounded-full border border-[#1B254B]/30 bg-[#FAF8F4] text-[#1B254B] text-xs font-semibold flex items-center justify-center mb-5 group-hover:bg-[#1B254B] group-hover:text-white transition-colors">
                  {item.step}
                </div>

                <h3 className="text-base font-semibold text-[#11131A] mb-2 group-hover:text-[#1B254B] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#525866] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <a
                href="#contact"
                className="mt-6 pt-3.5 border-t border-[#F0EDE6] flex items-center justify-between text-[11px] font-medium text-[#6B7280] group-hover:text-[#1B254B] transition-colors"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
