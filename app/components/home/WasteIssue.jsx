"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "../ScrollReveal";
import CardScatterAnimation from "./CardScatterAnimation";

const WasteIssue = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingText =
    "We’re Here to Change How People See Waste By Making Environmental Awareness Simple, Smart, and Accessible";
  const chars = Array.from(headingText);

  const cards = [
    {
      title: "Waste continues to increase every day",
      description:
        "Indonesia produces more than 190,000 tons of waste per day—the equivalent of dozens of skyscrapers filled with trash every 24 hours. Much of this comes from household activities, which may seem small but add up to a staggering amount when collected.",
      image: "/images/tumpukan-sampah.jpg",
    },
    {
      title: "Lack of Understanding Makes Problems Bigger",
      description:
        "Many people throw away their trash without knowing where it ultimately ends up. Lack of knowledge about waste sorting results in plastics being mixed with organic materials, hazardous materials being mixed with household waste, and making recycling difficult. Low awareness is one of the biggest reasons why the waste problem remains difficult to solve.",
      image: "/images/memasukan-sampah.jpg",
    },
    {
      title: "Using Technology to Address Waste Challenges",
      description:
        "ENVIX menggunakan AI Scanner dan AI Advisor untuk membantu masyarakat memahami jenis sampah, dampaknya, serta cara terbaik menanganinya. Dari pemindaian real-time hingga edukasi visual, ENVIX menjadikan kesadaran lingkungan lebih mudah, modern, dan menarik.",
      image: "/images/Envix-scan.jpeg",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-6xl">
          {/* <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
            {chars.map((char, i) => {
              const start = i * 0.001;
              const end = start + 0.3;
              const opacity = useTransform(
                scrollYProgress,
                [start, end],
                [0, 1]
              );
              return (
                <motion.span
                  key={i}
                  style={{ opacity, display: "inline-block" }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              );
            })}
          </h2> */}
          <ScrollReveal
            baseOpacity={0}
            enableBlur={true}
            baseRotation={0}
            blurStrength={15}
          >
            We’re Here to Change How People See Waste By Making Environmental
            Awareness Simple, Smart, and Accessible
          </ScrollReveal>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 py-2"
          >
            <span className="font-bold">
              Every day, Indonesia produces more than 190,000 tons of household
              waste — and more than 60% of it is poorly managed.
            </span>{" "}
            Plastic waste pollutes the ocean, organic waste accumulates in
            landfills and produces methane gas, while hazardous materials are
            often mixed with everyday waste without safe treatment.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 py-2"
          >
            The problem isn't just the volume of waste, but also a lack of
            understanding: Many people don't know what type of waste they throw
            away, its impact, and how to handle it.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 py-2"
          >
            ENVIX acts as a bridge between knowledge and action, providing a
            modern approach to waste management — with technology, real-time
            scanning, and education relevant to today's generation.
          </motion.p>
        </div>

        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              //   variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div> */}
      </div>
      <div className="h-screen">
        <CardScatterAnimation />
      </div>
    </section>
  );
};

export default WasteIssue;
