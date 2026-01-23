"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Flask", "Python"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Prisma ORM"],
  },
  {
    title: "Real-time & APIs",
    skills: ["REST APIs", "WebSockets", "JWT Auth"],
  },
  {
    title: "Visualization",
    skills: ["Highcharts", "Chart.js", "D3.js"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "Azure Cloud", "Jest", "Cypress"],
  },
]

function SkillCategory({
  category,
  index,
}: {
  category: (typeof skillCategories)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="space-y-3"
    >
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="text-sm text-muted-foreground bg-secondary hover:bg-primary/10 hover:text-primary transition-colors px-3 py-1.5 rounded-md"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 px-6 bg-secondary/30">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Skills & Technologies
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <SkillCategory
                key={category.title}
                category={category}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
