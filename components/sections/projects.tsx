"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Youtube } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "One Link Fintech – Admin Portal & KYC Platform",
    description:
      "Enterprise fintech platform with secure authentication, KYC verification workflows, and comprehensive admin dashboards. Led security hardening, migrated to HTTP-Only cookie sessions, and built a type-safe API layer across a TurboRepo monorepo architecture.",
    tech: ["Next.js", "TypeScript", "TurboRepo", "Tailwind CSS", "REST APIs"],
    link: null,
    featured: true,
  },
  {
    title: "OneNet – Enterprise Connection Framework",
    description:
      "Architected a comprehensive TypeScript-based connection framework standardizing frontend-backend communication. Built a Turborepo monorepo with 20+ modular components including JWT/OAuth authentication, AES-256 encryption, WebSocket real-time communication, RBAC, rate limiting, and circuit breaker patterns.",
    tech: ["TypeScript", "Next.js", "Node.js", "WebSocket", "JWT", "OAuth 2.0", "Redis"],
    link: null,
    featured: true,
  },
  {
    title: "ZiA Business Complex – Smart Building Dashboard",
    description:
      "Real-time BMS dashboard for a high-profile commercial complex in partnership with Siemens. Features live monitoring, system diagnostics, smart analytics, and admin panels for comprehensive building management.",
    tech: ["React", "Tailwind CSS", "Flask", "WebSockets", "MongoDB"],
    link: "https://www.youtube.com/watch?v=rVN8JoOcQ7c",
    featured: true,
  },
  {
    title: "IoT Dashboard – Suez Medical Complex",
    description:
      "Hospital energy and maintenance monitoring platform with AI-driven predictive insights. Integrated Building Management System data with comprehensive charts and real-time updates for facility management.",
    tech: ["Vue.js", "Flask", "MongoDB", "AI Analytics"],
    link: "https://www.youtube.com/watch?v=ky3e49s3Yq0",
    featured: true,
  },
  {
    title: "Layali Care – E-commerce Platform",
    description:
      "Full-featured e-commerce system for a cosmetics brand with product listings, shopping cart, order management, and secure authentication. Integrated with Paymob payment gateway.",
    tech: ["Next.js", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    link: null,
    featured: true,
  },
  {
    title: "Abdul Latif Jameel Warehouse Dashboard",
    description:
      "Real-time monitoring system for warehouse operations in Saudi Arabia, tracking employee occupancy, electrical consumption, carbon footprint, parking, CCTV, and fire alarms.",
    tech: ["React", "Flask", "WebSockets", "MongoDB"],
    link: "https://www.youtube.com/watch?v=UoYdAwrsQSA",
    featured: false,
  },
  {
    title: "Water & Sewage Stations Dashboard",
    description:
      "IoT solution for monitoring 5 water stations and 6 sewage stations with real-time tank levels, flow rates, pressure monitoring, and alarm systems.",
    tech: ["Vue.js", "Flask", "MongoDB", "IoT Sensors"],
    link: "https://www.youtube.com/watch?v=2amUaspt3cU",
    featured: false,
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>
          {project.link && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={`View ${project.title} demo`}
            >
              {project.link.includes("youtube") ? (
                <Youtube className="size-5" />
              ) : (
                <ExternalLink className="size-5" />
              )}
            </Link>
          )}
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Featured Projects
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
