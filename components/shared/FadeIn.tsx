"use client"

import { motion } from "motion/react"

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

// Small fade-up when the element scrolls into view.
// Used only in the banner, featured and categories sections.
export default function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
