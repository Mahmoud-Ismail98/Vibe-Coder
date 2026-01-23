"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "Front End Software Engineer",
    company: "One Link Fintech",
    location: "Remote",
    period: "Oct 2025 – Jan 2026",
    description: [
      "Led emergency response for a critical supply chain security breach, successfully sanitizing the codebase and hardening CI/CD pipelines against future dependency attacks",
      "Refactored authentication from insecure LocalStorage JWTs to HTTP-Only cookie-based session management, enhancing platform security compliance",
      "Redesigned the data-fetching layer implementing a centralized, type-safe PortalApiClient that reduced boilerplate code by 40%",
      "Integrated shared internal UI libraries across a TurboRepo monorepo, standardizing the design system for 3+ major internal applications",
      "Built high-complexity Admin Dashboards (KYC Pending Applications, User Roles) resolving hydration mismatches and form validation errors",
    ],
  },
  {
    title: "Web Developer",
    company: "EMS (Siemens Partner)",
    location: "Cairo, Egypt",
    period: "April 2024 – Oct 2025",
    description: [
      "Developed and maintained web platforms connecting hospitals, water stations, warehouses, and smart building complexes",
      "Built responsive front-end interfaces using React.js, Vue.js, and Tailwind CSS",
      "Designed and implemented RESTful APIs with Python Flask, integrating WebSocket for real-time data updates",
      "Managed MongoDB databases for real-time IoT data storage and retrieval",
      "Configured network infrastructure including DNS and IP management for secure connectivity",
      "Integrated Azure cloud services for scalable hosting and deployment",
    ],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Experience
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-8 border-l-2 border-border hover:border-primary transition-colors"
              >
                <div className="absolute -left-[9px] top-0 size-4 rounded-full bg-background border-2 border-primary" />
                
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.title}{" "}
                      <span className="text-primary">@ {exp.company}</span>
                    </h3>
                    <span className="text-sm font-mono text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                  
                  <ul className="space-y-2 pt-2">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground leading-relaxed flex gap-2"
                      >
                        <span className="text-primary mt-1.5 shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 p-6 rounded-lg bg-secondary/50 border border-border"
          >
            <h4 className="text-lg font-semibold text-foreground mb-2">Education</h4>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">B.Sc. in Mechatronics Engineering</span>
              {" "}— Higher Technological Institute (HTI)
            </p>
            <p className="text-sm text-muted-foreground">2016 – 2021 • GPA: 3.4/4.0</p>
            <p className="text-sm text-primary mt-2">
              Graduation Project: Autonomous Robotic System with Web-Based Control
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
