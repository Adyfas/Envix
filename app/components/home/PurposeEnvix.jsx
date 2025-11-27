// components/PurposeEnviix.jsx
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "lucide-react";
import { useRef } from "react";

const PurposeEnvix = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  return (
    <section
      ref={containerRef}
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          style={{ opacity, y }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            See How Envix Transforms Your Environmental Awareness in Just a Week
          </h2>
          <Link
            href="/ai"
          className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">
            Try AI Envix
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
              className="ml-1"
            >
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        <div className="relative my-12">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-300 transform -translate-y-1/2"></div>
          <div className="flex justify-between relative">
            {["Today", "3 Days", "Week In"].map((label, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-4 h-4 bg-white border-2 border-gray-400 rounded-full z-10"></div>
                <span className="mt-2 text-xs font-medium text-gray-600 bg-white px-2 py-1 rounded-md shadow-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
          >
            <h3 className="font-bold text-lg text-gray-900 mb-4">Get started</h3>
            <ul className="space-y-2">
              {[
                "Scan your first trash with AI Scanner",
                "Know the types of waste and their impacts",
                "Learn about decomposition times and recycling potential.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
          >
            <h3 className="font-bold text-lg text-gray-900 mb-4">Build Your Environmental Understanding</h3>
            <ul className="space-y-2">
              {[
                "Analyze your daily waste habits",
                "Consultation with Envix AI Advisor",
                "Read educational articles that are relevant to the waste you frequently throw away.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
          >
            <h3 className="font-bold text-lg text-gray-900 mb-4">
             Take Real Environmental Action
            </h3>
            <ul className="space-y-2">
              {[
                "Find the location of a waste bank or recycling center via Eco Map",
                "Start implementing simple zero-waste strategies",
                "Invite friends/family to start the same journey",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PurposeEnvix;