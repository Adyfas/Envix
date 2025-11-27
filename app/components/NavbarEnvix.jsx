"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  InstagramIcon,
  navItems,
  GithubIcon,
  WhatsAppIcon,
} from "./data/navigation";
import { usePathname } from "next/navigation";

export default function NavbarEnvix() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const router = usePathname();

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <div className="max-w-6xl mx-auto px-4 pt-5 pb-3">
          <nav className="md:bg-white backdrop-blur-2xl bg-transparent shadow-none rounded-full px-4 py-2 md:shadow-sm flex items-center justify-between w-full text-neon-dark">
            <div className="flex items-center space-x-2">
              <img src="/logo-envix.png" alt="logo" className="w-[50px] h-[50px]" />
              <Link href={"/"}>
                <span className="font-bold">Envix</span>
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${router === item.href && "text-gray-500 border-b"} hover:text-gray-500 transition-colors duration-200`}
                >
                  {item.name}
                </Link>
              ))}
              <button className="bg-neon-dark text-white px-4 py-2 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200">
                Get started
              </button>
            </div>

            <div className="md:hidden flex items-center space-x-4 bg-neon-dark p-2 rounded-md">
              <button
                onClick={toggleMenu}
                className="text-neon-dark focus:outline-none"
                aria-label="Toggle menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                >
                  <path
                    className="md:fill-neon-dark fill-white"
                    d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </div>


      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-white z-40 md:hidden"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.45 }}
              className="fixed inset-0 md:hidden bg-white z-50 flex flex-col text-neon-dark"
            >
              <div className="p-4 flex items-center justify-between border-b border-gray-200">
                <Link
                  href="/"
                  className="flex items-center space-x-3"
                  onClick={() => setIsOpen(false)}
                >
                  <img
                    src="/logo-envix.png"
                    alt="Envix logo"
                    className="w-10 h-10 rounded"
                  />
                  <span className="font-bold text-lg text-neon-dark">
                    Envix
                  </span>
                </Link>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="bg-neon-dark px-3 py-2 rounded-md text-sm text-white font-medium flex items-center space-x-1"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    <span>Close</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col grow px-6 py-8 space-y-5">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="w-full"
                  >
                    <motion.div
                      className="flex items-center justify-between cursor-pointer"
                      whileHover="hover"
                      initial="initial"
                    >
                      <Link
                        href={item.href}
                        className={`${router === item.href && "text-gray-500"} block text-left text-3xl font-black uppercase tracking-wide hover:text-gray-700 transition-colors`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                      <motion.div
                        variants={{
                          initial: { opacity: 0, y: 10, rotate: 0, scale: 0 },
                          hover: { opacity: 1, y: 0, rotate: 180, scale: 1 },
                        }}
                        transition={{
                          opacity: { duration: 0.3 },
                          y: { duration: 0.5, type: "spring", stiffness: 100 },
                          rotate: { duration: 0.6, ease: "easeOut" },
                          scale: { duration: 0.3 },
                        }}
                        className="ml-3"
                      >
                        {item.icon}
                      </motion.div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + navItems.length * 0.1 + 0.2 }}
                className="p-6 border-t border-gray-200"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                  <div className="flex space-x-4">
                    <Link
                      href="https://instagram.com/fixellweb"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neon-dark hover:text-gray-700 p-2 rounded-full bg-gray-100"
                    >
                      <InstagramIcon />
                    </Link>
                    <Link
                      href="https://github.com/Adyfas"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neon-dark hover:text-gray-700 p-2 rounded-full bg-gray-100"
                    >
                      <GithubIcon />
                    </Link>
                    <Link
                      href="https://wa.me/6283184307973"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neon-dark hover:text-gray-700 p-2 rounded-full bg-gray-100"
                    >
                      <WhatsAppIcon />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}