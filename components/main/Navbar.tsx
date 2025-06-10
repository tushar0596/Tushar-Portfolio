"use client"

import { useState, useEffect } from "react"
import { Menu, X, Zap, Code, Award, Briefcase, Mail, UserRound,  } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "#hero", label: "About", icon:  UserRound},
  { href: "#services", label: "Services", icon: Briefcase },
  { href: "#career-timeline", label: "Career", icon: Award },
  { href: "#skills", label: "Skills", icon: Code },
  { href: "#projects", label: "Projects", icon: Zap },
  { href: "#contactme", label: "Contact", icon: Mail }, // Fixed the href to match your contact section
]

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredLink, setHoveredLink] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section based on scroll position
      const sections = navLinks.map((link) => link.href.substring(1))
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 40 && rect.bottom >= 150
        }
        return false
      })

      if (currentSection) {
        setActiveSection(`#${currentSection}`)
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Call once to set initial state
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false)
    const sectionId = href.substring(1)
    const element = document.getElementById(sectionId)

    if (element) {
      const offsetTop = element.offsetTop - 100 // Account for navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  return (
    <>
      <nav className="flex flex-row w-full py-6">
        <div
          className={`fixed w-full flex justify-center px-3 z-50 transition-all duration-500 ${
            isScrolled ? "transform translate-y-2" : ""
          }`}
        >
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`relative flex justify-between items-center w-full backdrop-blur-xl border rounded-2xl py-2 px-6 z-50 max-w-7xl transition-all duration-300 overflow-hidden ${
              isScrolled
                ? "bg-[#03001466] border-white/20 shadow-2xl shadow-purple-500/10"
                : "bg-[#03001442] border-white/10 shadow-xl shadow-purple-500/5"
            }`}
          >
            {/* Animated Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 animate-pulse"></div>
            <div className="absolute top-0 left-1/4 w-2 h-2 bg-purple-400/30 rounded-full animate-bounce delay-100"></div>
            <div className="absolute bottom-0 right-1/3 w-1.5 h-1.5 bg-cyan-400/30 rounded-full animate-bounce delay-300"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>

            {/* Logo/Brand - TP */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 flex items-center"
            >
              <div
                className="relative group cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-all duration-300">
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Glowing border effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-50 blur-sm transition-opacity duration-300"></div>

                  {/* TP Text */}
                  <span className="relative z-10 text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                    TP
                  </span>

                  {/* Floating particles */}
                  <div className="absolute top-1 right-1 w-1 h-1 bg-white/50 rounded-full animate-ping"></div>
                  <div className="absolute bottom-1 left-1 w-0.5 h-0.5 bg-white/30 rounded-full animate-pulse delay-300"></div>
                </div>

     
              
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-2 relative z-10">
              {navLinks.map((link, index) => {
                const IconComponent = link.icon
                const isActive = activeSection === link.href
                const isHovered = hoveredLink === link.href

                return (
                  <motion.button
                    key={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    onMouseEnter={() => setHoveredLink(link.href)}
                    onMouseLeave={() => setHoveredLink("")}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative px-4 xl:px-6 py-3 rounded-xl transition-all duration-300 group flex items-center space-x-2 ${
                      isActive
                        ? "text-white bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {/* Icon */}
                    <motion.div
                      animate={{
                        scale: isActive || isHovered ? 1.1 : 1,
                        rotate: isActive ? 360 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`transition-colors duration-300 ${
                        isActive ? "text-purple-400" : "text-gray-400 group-hover:text-purple-300"
                      }`}
                    >
                      <IconComponent size={18} />
                    </motion.div>

                    {/* Label */}
                    <span className="text-sm xl:text-base font-medium">{link.label}</span>

                    {/* Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl border border-purple-500/20"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}

                    {/* Hover Glow Effect */}
                    {isHovered && !isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-xl"
                      />
                    )}

                    {/* Bottom Glow Line */}
                    <span
                      className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 transition-all duration-300 ${
                        isActive ? "w-3/4 opacity-100" : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-70"
                      }`}
                    />
                  </motion.button>
                )
              })}
            </div>

            {/* Mobile Navigation Header */}
            <div className="lg:hidden flex items-center space-x-4 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center space-x-2"
              >
                <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-white font-semibold text-base sm:text-lg hidden sm:block">Navigation</span>
              </motion.div>

              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-white hover:text-purple-300 transition-colors duration-300 bg-white/5 rounded-lg hover:bg-white/10"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ y: -20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-24 left-3 right-3 bg-[#03001488] backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl shadow-purple-500/20 overflow-hidden max-h-[80vh] overflow-y-auto"
            >
              {/* Mobile Menu Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5"></div>
              <div className="absolute top-2 right-4 w-20 h-20 bg-purple-500/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-2 left-4 w-16 h-16 bg-cyan-500/10 rounded-full blur-xl"></div>

              {/* Mobile Header */}
              <div className="relative z-10 flex items-center justify-center mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">TP</span>
                  </div>
                  <span className="text-white font-semibold text-lg">Tushar Patel</span>
                </div>
              </div>

              <div className="relative z-10 flex flex-col space-y-2">
                {navLinks.map((link, index) => {
                  const IconComponent = link.icon
                  const isActive = activeSection === link.href

                  return (
                    <motion.button
                      key={link.href}
                      onClick={() => handleLinkClick(link.href)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex items-center space-x-3 py-4 px-4 rounded-xl transition-all duration-300 group ${
                        isActive
                          ? "text-white bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 shadow-lg shadow-purple-500/10"
                          : "text-gray-300 hover:text-white hover:bg-white/5 hover:border-white/10 border border-transparent"
                      }`}
                    >
                      <motion.div
                        animate={{
                          scale: isActive ? 1.1 : 1,
                          rotate: isActive ? 360 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`transition-colors duration-300 ${
                          isActive ? "text-purple-400" : "text-gray-400 group-hover:text-purple-300"
                        }`}
                      >
                        <IconComponent size={20} />
                      </motion.div>
                      <span className="font-medium text-base">{link.label}</span>

                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-auto w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"
                        />
                      )}
                    </motion.button>
                  )
                })}
              </div>

              {/* Mobile Footer */}
              <div className="relative z-10 mt-6 pt-4 border-t border-white/10 text-center">
                <p className="text-gray-400 text-sm">Ready to build something amazing?</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
