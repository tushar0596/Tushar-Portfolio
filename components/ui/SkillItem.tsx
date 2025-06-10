"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"

interface SkillItemProps {
  id: number
  src: string
  width: number
  height: number
  skillName: string
  skillLevel: number
  category?: string
}

const SkillItem = ({ id, src, width, height, skillName, skillLevel }: SkillItemProps) => {
  const { ref, inView } = useInView({ triggerOnce: true })

  const variants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: id * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      className="group"
    >
      <div className="flex flex-col items-center p-4 bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-2xl hover:border-purple-500/50 hover:bg-[#ffffff12] transition-all duration-300 hover:scale-105 h-full">
        <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
          <Image
            src={src || "/placeholder.svg"}
            width={width}
            height={height}
            alt={skillName}
            className="w-full h-full object-contain"
          />
        </div>

        <h4 className="text-sm md:text-base font-medium text-white text-center mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-cyan-500 transition-all">
          {skillName}
        </h4>

        {/* Skill Level Indicator */}
        <div className="w-full bg-[#252134] rounded-full h-1.5 mb-1">
          <motion.div
            className="bg-gradient-to-r from-purple-500 to-cyan-500 h-1.5 rounded-full"
            initial={{ width: 0 }}
            animate={inView ? { width: `${skillLevel}%` } : { width: 0 }}
            transition={{ delay: id * 0.1 + 0.5, duration: 1 }}
          />
        </div>

        <span className="text-xs text-gray-400">{skillLevel}%</span>
      </div>
    </motion.div>
  )
}

export default SkillItem
