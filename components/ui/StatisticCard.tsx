"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { slideInWithDelay } from "@/utils/motion"
import CountUp from "react-countup"

interface StatisticCardProps {
  id: number
  icon: string
  number: number
  suffix?: string
  description: string
}

const StatisticCard = ({ id, icon, number, suffix, description }: StatisticCardProps) => {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={slideInWithDelay(id * 0.2)}
      className="flex-1 min-w-0"
    >
      <div className="flex flex-col items-center border border-[#7042f88b] p-4 text-center bg-[#ffffff08] backdrop-blur-xl rounded-xl hover:border-purple-500/50 transition-all duration-300 h-full">
        <div className="w-8 h-8 mb-3 flex items-center justify-center">
          <Image
            src={icon || "/placeholder.svg"}
            alt="Statistic Icon"
            className="w-full h-full object-contain"
            width={32}
            height={32}
          />
        </div>
        <h3 className="font-bold text-xl md:text-2xl text-white mb-2">
          {inView ? (
            <>
              <CountUp end={number} duration={2.5} />
              {suffix}
            </>
          ) : (
            0
          )}
        </h3>
        <p className="text-gray-400 text-sm font-medium leading-tight">{description}</p>
      </div>
    </motion.div>
  )
}

export default StatisticCard
