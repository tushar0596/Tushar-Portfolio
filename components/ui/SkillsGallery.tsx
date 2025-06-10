"use client"
import SkillItem from "./SkillItem"
import { motion } from "framer-motion"

interface Skill {
  id: number
  image: string
  width: number
  height: number
  skillName: string
  skillLevel: number
  category?: string
}

interface SkillsGalleryProps {
  title?: string
  skillsData: Skill[]
}

const SkillsGallery = ({ skillsData }: SkillsGalleryProps) => {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {skillsData.map((skill) => (
            <SkillItem
              key={skill.id}
              id={skill.id}
              src={skill.image}
              width={skill.width}
              height={skill.height}
              skillName={skill.skillName}
              skillLevel={skill.skillLevel}
              category={skill.category}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default SkillsGallery
