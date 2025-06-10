"use client"
import {
  CodeBracketIcon,
  CogIcon,
  CommandLineIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline"

interface ServiceCardProps {
  name: string
  description: string
  icon: string
  index: number
}

const iconMap = {
  code: CodeBracketIcon,
  settings: CogIcon,
  robot: CommandLineIcon,
  rocket: RocketLaunchIcon,
  shield: ShieldCheckIcon,
}

const ServiceCard = ({ name, description, icon, index }: ServiceCardProps) => {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || CodeBracketIcon

  return (
    <div className="group bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:bg-[#ffffff12] hover:scale-105 h-full">
      <div className="flex flex-col h-full">
        {/* Header Section with Icon and Title */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 group-hover:scale-110 transition-transform">
            <IconComponent className="w-12 h-12 rounded-xl border border-[#7042f88b] p-2 text-[#7042f88b] group-hover:text-purple-400 group-hover:border-purple-400 transition-colors" />
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-xl font-semibold text-white leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-cyan-500 transition-all">
              {name}
            </h4>
          </div>
        </div>

        {/* Description Section */}
        <div className="flex-grow">
          <p className="text-gray-400 leading-relaxed text-sm">{description}</p>
        </div>

        {/* Optional Footer/CTA */}
        
      </div>
    </div>
  )
}

export default ServiceCard
