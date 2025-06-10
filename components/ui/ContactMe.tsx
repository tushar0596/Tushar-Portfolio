/* eslint-disable react/no-unescaped-entities */
"use client"
import { useState, useRef } from "react"
import type React from "react"
import { sendForm } from "@emailjs/browser" 
import { motion, AnimatePresence } from "framer-motion"
import { HiOutlineEnvelope, HiUser, HiPhone, HiChatBubbleBottomCenter } from "react-icons/hi2"
import { FaPaperPlane, FaRocket } from "react-icons/fa"
import SectionHeader from "../ui/SectionHeader"

const ContactMe = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState("")
  const formRef = useRef<HTMLFormElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!formRef.current) return

    try {
      await sendForm(
        "service_0sy7jck",    
        "template_r67nxxk",  
        formRef.current,
        "BB8XBQQF-lnxZyyfU"   
      )

      setIsSubmitted(true)
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    } catch (error) {
      console.error("EmailJS Error:", error)
      // Optionally handle error state here
      alert("Failed to send message. Please try again later.")
    } finally {
      setIsSubmitting(false)
      // Reset submission state after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
      }, 3000)
    }
  }

  const inputFields = [
    { name: "name", label: "Full Name", type: "text", icon: HiUser, required: true },
    { name: "email", label: "Email Address", type: "email", icon: HiOutlineEnvelope, required: true },
    { name: "phone", label: "Phone Number", type: "tel", icon: HiPhone, required: false },
    { name: "subject", label: "Project Subject", type: "text", icon: HiChatBubbleBottomCenter, required: true },
  ]

  return (
    <section id="contactme" className="py-20 px-4 lg:px-8 xl:px-16 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl animate-bounce"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <SectionHeader
          title="Contact"
          subtitle="Let’s team up and make something awesome!"
          Icon={<HiOutlineEnvelope />}
        />

        <div className="max-w-6xl mx-auto mt-16">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left Side - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div className="bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                    Get In Touch
                  </span>
                </h3>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <HiOutlineEnvelope className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Email</p>
                      <p className="text-white font-medium">tusharpatel0596@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <FaRocket className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Response Time</p>
                      <p className="text-white font-medium">Within 24 hours</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl border border-purple-500/20">
                  <h4 className="text-white font-semibold mb-2">Why Work With Me?</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>○ Enterprise-grade solutions</li>
                    <li>○ Fast turnaround times</li>
                    <li>○ Clear communication</li>
                    <li>○ 100% client satisfaction</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-[#ffffff08] backdrop-blur-xl border border-[#7042f88b] rounded-3xl p-10 relative overflow-hidden">
                {/* Form Success Animation */}
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 backdrop-blur-xl flex items-center justify-center z-20 rounded-3xl"
                    >
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                          <FaRocket className="w-8 h-8 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent! 🚀</h3>
                        <p className="text-gray-300">I'll get back to you within 24 hours!</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                  {/* Name and Email Row */}
                  <div className="grid md:grid-cols-2 gap-8">
                    {inputFields.slice(0, 2).map((field, index) => {
                      const IconComponent = field.icon
                      return (
                        <motion.div
                          key={field.name}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          viewport={{ once: true }}
                        >
                          <label className="block text-gray-300 text-sm font-medium mb-3">{field.label}</label>
                          <div className="relative">
                            <div
                              className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
                                focusedField === field.name || formData[field.name as keyof typeof formData]
                                  ? "text-purple-400"
                                  : "text-gray-400"
                              }`}
                            >
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <input
                              type={field.type}
                              name={field.name}
                              value={formData[field.name as keyof typeof formData]}
                              onChange={handleInputChange}
                              onFocus={() => setFocusedField(field.name)}
                              onBlur={() => setFocusedField("")}
                              required={field.required}
                              className={`w-full pl-14 pr-6 py-5 bg-[#ffffff08] border rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 text-base ${
                                focusedField === field.name
                                  ? "border-purple-500 bg-[#ffffff12] shadow-lg shadow-purple-500/20"
                                  : "border-[#7042f88b] hover:border-[#7042f8aa]"
                              }`}
                              placeholder={`${field.label.toLowerCase()}`}
                            />
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Phone and Subject Row */}
                  <div className="grid md:grid-cols-2 gap-8">
                    {inputFields.slice(2, 4).map((field, index) => {
                      const IconComponent = field.icon
                      return (
                        <motion.div
                          key={field.name}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: (index + 2) * 0.1, duration: 0.5 }}
                          viewport={{ once: true }}
                        >
                          <label className="block text-gray-300 text-sm font-medium mb-3">
                            {field.label} {!field.required && <span className="text-gray-500">(Optional)</span>}
                          </label>
                          <div className="relative">
                            <div
                              className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300 ${
                                focusedField === field.name || formData[field.name as keyof typeof formData]
                                  ? "text-purple-400"
                                  : "text-gray-400"
                              }`}
                            >
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <input
                              type={field.type}
                              name={field.name}
                              value={formData[field.name as keyof typeof formData]}
                              onChange={handleInputChange}
                              onFocus={() => setFocusedField(field.name)}
                              onBlur={() => setFocusedField("")}
                              required={field.required}
                              className={`w-full pl-14 pr-6 py-5 bg-[#ffffff08] border rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 text-base ${
                                focusedField === field.name
                                  ? "border-purple-500 bg-[#ffffff12] shadow-lg shadow-purple-500/20"
                                  : "border-[#7042f88b] hover:border-[#7042f8aa]"
                              }`}
                              placeholder={`${field.label.toLowerCase()}`}
                            />
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Message Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <label className="block text-gray-300 text-sm font-medium mb-3">Project Details</label>
                    <div className="relative">
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField("")}
                        required
                        rows={6}
                        className={`w-full p-6 bg-[#ffffff08] border rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 resize-none text-base ${
                          focusedField === "message"
                            ? "border-purple-500 bg-[#ffffff12] shadow-lg shadow-purple-500/20"
                            : "border-[#7042f88b] hover:border-[#7042f8aa]"
                        }`}
                        placeholder="Tell me about your project... What's your vision? What are your goals? Any specific requirements?"
                      />
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-5 px-8 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 text-lg"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                          />
                          <span>Launching Message...</span>
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="w-5 h-5" />
                          <span>Send</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactMe
