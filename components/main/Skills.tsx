/* eslint-disable react/no-unescaped-entities */
"use client"
import { SkillsData } from "@/data/Skills"
import { BeakerIcon } from "@heroicons/react/24/solid"
import SectionHeader from "../ui/SectionHeader"
import { useInView } from "react-intersection-observer"
import SkillsGallery from "../ui/SkillsGallery"
import { motion } from "framer-motion"

const Skills = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  })

  return (
    <section
      ref={ref}
      id="skills"
      className="relative flex flex-col items-center justify-center gap-8 py-20 px-4 lg:px-8 xl:px-16 overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-[-10]">
        <video
          className="w-full h-full object-cover opacity-20"
          preload="none"
          playsInline
          loop
          muted
          autoPlay
          src="/video/death_star.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/50 via-[#030014]/30 to-[#030014]/50"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            title="My Technical Knowledge"
            subtitle="These are the skills I enjoy working with, but not the only tools in my toolbox."
            Icon={<BeakerIcon />}
          />
        </motion.div>

        {/* Intro Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center max-w-4xl mx-auto mt-8 mb-16"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            From  financial systems to modern web applications, I've gathered Knowledge of comprehensive tech stack
            that enables me to deliver{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold">
              scalable, secure, and innovative solutions
            </span>
            .
          </p>
        </motion.div>

        {/* Skills Gallery */}
        <SkillsGallery skillsData={SkillsData} />

        {/* Bottom CTA */}
      
      </div>
    </section>
  )
}

export default Skills
