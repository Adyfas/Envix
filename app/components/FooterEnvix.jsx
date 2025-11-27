"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

export default function FooterEnvix() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);

  return (
    <footer
      ref={containerRef}
      className="relative w-full bg-neon-dark text-white pt-20 pb-10 overflow-hidden"
    >
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-black/10 -z-10"
      />

      <div className="max-w-6xl mx-auto px-4 flex flex-col min-h-[400px]">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-10 grow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="shrink-0"
          >
            <div className="flex items-center space-x-2">
              <img
                src="/logo-envix.png"
                alt="logo"
                className="w-[50px] h-[50px]"
              />
              <Link href={"/"}>
                <span className="font-bold text-xl">Envix</span>
              </Link>
            </div>
            <p className="text-sm text-gray-300 max-w-xs mt-3">
              Envix is a modern platform designed to empower your digital
              journey with seamless tools and elegant design.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 grow">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-200 mb-4">
                Menu
              </h3>
              <ul className="space-y-2">
                {["About", "Services", "Insights", "Contact"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-200 mb-4">
                Social
              </h3>
              <ul className="space-y-2">
                {["Facebook", "Instagram", "LinkedIn"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`https://${item.toLowerCase()}.com/your`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-200 mb-4">
                Contact
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:contact.adyfas@gmail.com"
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    contact.adyfas@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6283184307973"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    +62 831-8430-7973
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        <div className="mt-auto">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8 }}
            className="h-px bg-white/20 mb-4"
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} Envix. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-300">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
