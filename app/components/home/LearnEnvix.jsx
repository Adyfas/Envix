// components/LearnPageEnvix.jsx
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LearnEnvix = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  const cards = [
    {
      title: "How to Create an Impact Marketing Campaign with Global Mindset",
      category: "Marketing Strategy",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      type: "video",
    },
    {
      title:
        "10 Guerrilla Marketing Tactics Every Startup Should Implement in 2025",
      category: "Startup Growth",
      image:
        "https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      type: "article",
    },
    {
      title:
        "The 2025 AI Content Creation Playbook: How to Win Every Dollar in the Age of AI",
      category: "AI & Automation",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      type: "video",
    },
    {
      title:
        "How Marketing for B2B SaaS Enterprises Started: A Deep Dive into the Future",
      category: "B2B Marketing",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      type: "video",
    },
    {
      title:
        "How to Choose the Best Freelance Marketing Platform (Marketplace vs. Expert Network)",
      category: "Freelance Marketing",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      type: "guide",
    },
    {
      title:
        "Marketing’s Made Knows Moment & a CFO’s Guide to Stack Communication",
      category: "Leadership",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      type: "video",
    },
  ];

  return (
    <section ref={containerRef} className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div style={{ opacity, y }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
            Learn with Envix
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Explore our library of guides, videos, and playbooks to master
            marketing in the AI era.
          </p>
        </motion.div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Gambar */}
              <div className="relative h-48 w-full">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
              </div>

              {/* Teks Overlay */}
              <div className="p-5">
                <span className="inline-block text-xs font-medium text-gray-500 mb-2">
                  {card.category}
                </span>
                <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2">
                  {card.title}
                </h3>
                <div className="flex items-center justify-between">
                  {card.type === "video" ? (
                    <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                      Watch Now
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <line x1="10" y1="9" x2="8" y2="9"></line>
                      </svg>
                      Read
                    </span>
                  )}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-gray-400 group-hover:text-gray-600 transition-colors"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5l7 7-7 7"></path>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearnEnvix;
