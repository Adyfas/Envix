"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export default function HeroHomeEnvix() {
  const [selectedVideo, setSelectedVideo] = useState("");
  useEffect(() => {
    const videos = ["/video/Gunung-sampah.mp4", "/video/Buang-Sampah.mp4"];
    const randomIndex = Math.floor(Math.random() * videos.length);
    setSelectedVideo(videos[randomIndex]);
  }, []);

  const container = useRef();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "95vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.3, 0]);

  return (
    <section
      ref={container}
      className="h-screen w-full overflow-hidden relative"
    >
      <motion.div style={{ y, opacity }}>
        {selectedVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover saturate-0"
            style={{ filter: "saturate(0)" }}
          >
            <source src={selectedVideo} type="video/mp4" />
            Video Hilang
          </video>
        )}

        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 h-full flex flex-col justify-between max-w-7xl mx-auto px-6 py-8 md:px-12 lg:px-20">
          <div className="absolute  bottom-35 right-8 bg-neon-dark text-white p-6 rounded-lg shadow-lg max-w-xs overflow-hidden">
            <div className="w-full h-32 mb-4 overflow-hidden rounded-md">
              <iframe
                src={
                  selectedVideo === "/video/Gunung-sampah.mp4"
                    ? "https://www.youtube.com/embed/Oc-NAN_rEi0"
                    : "https://www.youtube.com/embed/zq7ec6Mo530"
                }
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <h3 className="font-bold text-lg mb-2">
              {selectedVideo === "/video/Gunung-sampah.mp4"
                ? "GARBAGE WASTE HILL"
                : "Waste Management Commercial"}
            </h3>
            <p className="text-sm mb-4">
              {selectedVideo === "/video/Gunung-sampah.mp4"
                ? "A stark look at the mounting problem of unmanaged trash and its environmental consequences."
                : "A concise showcase of modern waste collection and recycling solutions for cleaner, sustainable cities."}
            </p>
            <Link
              target="_blank"
              href={
                selectedVideo === "/video/Gunung-sampah.mp4"
                  ? "https://www.youtube.com/embed/Oc-NAN_rEi0"
                  : "https://www.youtube.com/embed/zq7ec6Mo530"
              }
              className="flex items-center gap-1 text-sm font-medium hover:underline"
            >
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
                <path d="M5 12h14"></path>
                <path d="M12 5l7 7-7 7"></path>
              </svg>
              See More
            </Link>
          </div>
          <div className="max-w-2xl mt-12 flex flex-col items-start justify-center h-screen ">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4"
            >
              A New Era of Environmental Awareness Begins Here
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-200 mb-8"
            >
              Where Intelligent Technology Helps You Understand Every Piece of
              Waste, Transform Every Small Action, and Build a Greener Future
              for Us All.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                href="/start"
                className="inline-flex items-center text-sm font-medium text-white border-b border-white pb-1 hover:border-transparent transition-colors"
              >
                Start
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="ml-2"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1,
              repeat: Infinity,
              repeatType: "reverse",
              duration: 1.5,
            }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex justify-center"
          >
            <div className="w-4 h-1 bg-white rounded-full"></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
