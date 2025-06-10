"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { FaGithub, FaLinkedinIn, FaEnvelope, FaBriefcase } from "react-icons/fa"
import { TextGenerateEffect } from "../ui/TextGenerateEffect"
import { slideInFromLeft, slideInFromRight } from "@/utils/motion"
import StarsCanvas from "./StarBackground"
import { statisticsData } from "@/data/Statistic"
import StatisticCard from "../ui/StatisticCard"

const socialLinks = [
  {
    href: "https://github.com/tushar2456",
    label: "GitHub",
    icon: <FaGithub />,
  },
  {
    href: "https://linkedin.com/in/tushar-patel",
    label: "LinkedIn",
    icon: <FaLinkedinIn />,
  },
  {
    href: "mailto:tusharpatel0596@gmail.com",
    label: "Email",
    icon: <FaEnvelope />,
  },
]

const Hero = () => {
  const [showStars, setShowStars] = useState(true)

  return (
    <section id="hero" className="flex items-center h-auto md:min-h-[70vh] lg:min-h-[80vh] py-2 px-2 mt-12 text-white">
      <div className="container mx-auto flex flex-wrap items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(1)}
          className="w-full md:w-1/2 flex flex-col md:items-start items-center"
        >
          <div className="flex items-center mb-2">
            <div className="Welcome-box py-2 px-2 border border-[#7042f88b] opacity-[0.9]">
              <FaBriefcase className="text-[#b49bff] mr-[10px] h-5 w-5" />
              <div className="Welcome-text italic md:text-xl text-xs px-2 ml-[-12px] font-semibold">
                Software Engineer & PM
              </div>
            </div>
          </div>
          <h2 className="md:text-5xl text-xl font-bold leading-tight">
            From{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Wall Street
            </span>{" "}
            to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Startups</span>
          </h2>
          <h4 className="md:text-xl text-base font-medium text-gray-400 mt-1 mb-[-6px] italic flex ">
            <Image src="/united-states.png" alt="USA Flag" width={24} height={24} className="mr-2" />
            Serving Global Clients
          </h4>

          <TextGenerateEffect words="Former Software Engineer & Project Manager with experience at world's biggest financial firms - UBS, Nomura, State Street, and Citibank. Now I bring that same precision, dedication, and ownership to every client I work with, from established businesses to scaling startups. Whether it's full-stack apps, custom CRM/ERP, or AI automation - your satisfaction is my top priority." />
          <div className="mt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                {statisticsData.map(({ id, icon, number, suffix, description }) => (
                  <StatisticCard
                    key={id}
                    id={id}
                    icon={icon}
                    number={number}
                    suffix={suffix}
                    description={description}
                  />
                ))}
              </div>
            </div>
      
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromRight(1)}
          className="w-full md:w-1/2 px-4 mt-6 md:mt-2 flex justify-center items-center"
        >
          <div className="relative overflow-hidden rounded-full bg-[#ffffff10] backdrop-blur-xl border border-border-custom flex justify-center items-center shadow-sm shadow-gray-800 w-[200px] h-[300px] md:w-[250px] md:h-[300px] lg:w-[300px] lg:h-[370px]">
            <Image
              src="/Profile-Ted.jpg"
              alt="Tushar Patel - Senior Developer & Project Manager"
              className="object-fill object-bottom"
              priority
              fill
              quality={80}
              sizes="(max-width: 768px) 100vw, 
              (max-width: 1200px) 50vw, 
              33vw"
            />
          </div>
        </motion.div>
      </div>
      <StarsCanvas show={showStars} />
    </section>
  )
}

export default Hero
