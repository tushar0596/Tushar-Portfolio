/* eslint-disable react/no-unescaped-entities */
"use client"
import { ServicesApps, ServicesData } from "@/data/Services"
import Image from "next/image"
import SectionHeader from "../ui/SectionHeader"
import { BriefcaseIcon } from "@heroicons/react/24/solid"
import ServiceCard from "../ui/ServiceCard"
import ServiceIconItem from "../ui/ServiceIconItem"
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const Services = () => {
  const totalCount = ServicesApps.length
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section className="px-4 lg:px-8 xl:px-16 py-20" id="services">
      <div className="container mx-auto">
        <SectionHeader
          title="What You Get When We Work Together"
          subtitle="Enterprise-Grade Solutions with Startup Agility"
          Icon={<BriefcaseIcon />}
        />

        {/* Intro Text */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={slideInFromTop(0.3)}
          className="text-center max-w-4xl mx-auto mt-12 mb-16"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            From my experience at{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold">
              UBS, Nomura, State Street, and Citibank
            </span>
            , I deliver enterprise-grade applications with the agility and innovation that startups & businesses needs to thrive.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {ServicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={slideInFromLeft(0.4 + index * 0.1)}
            >
              <ServiceCard name={service.name} description={service.description} icon={service.icon} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Tech Stack Circular Display */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={slideInFromLeft(0.8)}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="relative flex w-[20rem] aspect-square border border-[#252134] rounded-full">
                <div className="flex w-56 aspect-square m-auto border border-[#252134] rounded-full">
                  <div className="w-[5rem] m-auto aspect-square p-[0.2rem] rounded-full border border-[#252134] bg-gradient-to-r from-purple-500/20 to-cyan-500/20">
                    <div className="flex items-center justify-center w-full h-full z-50 bg-[#030014] rounded-full">
                      <Image src="/baby-yoda.png" width={35} height={35} alt="Tech stack center" />
                    </div>
                  </div>
                </div>
                <ul>
                  {ServicesApps.map((app, index) => (
                    <ServiceIconItem
                      key={index}
                      id={app.id}
                      title={app.title}
                      icon={app.icon}
                      width={app.width}
                      height={app.height}
                      totalCount={totalCount}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right - Tech Categories */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={slideInFromRight(0.8)}
            className="space-y-6"
          >
            <div className="mb-8">
              <h3 className="text-3xl text-center font-bold text-white mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                  Technology Stack
                </span>
              </h3>
             
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300">
                <h4 className="text-white font-semibold mb-2 text-lg">Frontend</h4>
                <p className="text-gray-400">React, Next.js, TypeScript, React Native, Flutter</p>
              </div>
              <div className="bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300">
                <h4 className="text-white font-semibold mb-2 text-lg">Backend</h4>
                <p className="text-gray-400">Node.js, NestJS, Java, Spring</p>
              </div>
              <div className="bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300">
                <h4 className="text-white font-semibold mb-2 text-lg">Database</h4>
                <p className="text-gray-400">PostgreSQL, MongoDB, MySQL </p>
              </div>
              <div className="bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300">
                <h4 className="text-white font-semibold mb-2 text-lg">Cloud and Tools</h4>
                <p className="text-gray-400">AWS, Azure, GCP, Docker, Kubernates, Jest, n8n</p>
              </div>
            </div>
          </motion.div>
        </div>

       
      </div>
    </section>
  )
}

export default Services
