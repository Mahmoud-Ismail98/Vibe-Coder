"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              About Me
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m a Front-End Developer with <span className="text-foreground font-medium">3+ years of experience</span> building 
                web applications that solve real-world problems. My journey started with mechatronics engineering, 
                which gave me a unique perspective on combining hardware and software solutions.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                My experience spans <span className="text-primary">fintech platforms</span>, 
                <span className="text-primary"> real-time IoT dashboards</span>, and <span className="text-primary">enterprise systems</span>. 
                Recently at <span className="text-foreground">One Link Fintech</span>, I led security hardening efforts, 
                architected type-safe API layers, and built KYC admin dashboards across a TurboRepo monorepo.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                In fintech, I&apos;ve developed expertise in <span className="text-foreground">secure authentication systems</span>, 
                <span className="text-foreground">payment workflows</span>, and <span className="text-foreground">regulatory compliance (KYC/AML)</span>. 
                I understand the critical importance of security in financial applications—from responding to supply chain attacks, 
                to implementing HTTP-only cookie sessions and designing role-based access control systems that meet enterprise standards.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                I work primarily with <span className="text-foreground">React, Next.js, and TypeScript</span> on the frontend, 
                while leveraging <span className="text-foreground">Node.js, Flask, and PostgreSQL</span> on the backend.
                I&apos;ve had the privilege of working on production systems for fintech, hospitals, warehouses, and smart buildings.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-medium text-foreground mb-3">Technologies I work with:</p>
              <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                {[
                  "React",
                  "Next.js",
                  "Vue.js",
                  "TypeScript",
                  "Node.js",
                  "Python/Flask",
                  "PostgreSQL",
                  "MongoDB",
                ].map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-primary">▹</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
