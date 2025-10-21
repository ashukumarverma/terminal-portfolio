"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

interface GuestViewProps {
  onBack: () => void;
}

export const GuestView = ({ onBack }: GuestViewProps) => {
  return (
    <div className="relative min-h-screen bg-white overflow-y-auto">
      {/* Switch Mode Button */}
      <button
        onClick={onBack}
        className="fixed top-6 right-6 z-50 px-6 py-2 border-2 border-gray-900 text-gray-900 rounded-none hover:bg-gray-900 hover:text-white transition-all duration-300 font-medium"
      >
        ← Switch Mode
      </button>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center p-8 border-b border-gray-200">
          <div className="max-w-4xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-4 text-gray-600 font-mono text-sm"
            >
              PORTFOLIO 2025
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold mb-6 text-gray-900 tracking-tight"
            >
              {profile.name.split(" ").map((word, i) => (
                <div key={i}>{word}</div>
              ))}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-px bg-gray-900"></div>
              <p className="text-xl md:text-2xl text-gray-700 font-light">
                {profile.role}
              </p>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-gray-600 mb-12 font-mono text-sm"
            >
              {profile.location}
            </motion.p>
          </div>
        </section>

        {/* About Section */}
        <section className="min-h-screen flex items-center justify-center p-8 border-b border-gray-200 bg-gray-50">
          <div className="max-w-4xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-gray-600 font-mono text-sm"
            >
              01. ABOUT
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 tracking-tight"
            >
              Background
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-700 leading-relaxed mb-12 font-light"
            >
              {profile.bio}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-sm font-mono text-gray-600 mb-6 uppercase tracking-wider">
                Areas of Interest
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {profile.interests.map((interest, index) => (
                  <motion.div
                    key={interest}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="border-l-2 border-gray-900 pl-4 py-2"
                  >
                    <span className="text-gray-900 font-medium">
                      {interest}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="min-h-screen flex items-center justify-center p-8 border-b border-gray-200">
          <div className="max-w-6xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-gray-600 font-mono text-sm"
            >
              02. EXPERTISE
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 tracking-tight"
            >
              Skills & Technologies
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-sm font-mono text-gray-600 mb-6 uppercase tracking-wider">
                  Languages
                </h3>
                <div className="space-y-3">
                  {skills.languages.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * index }}
                      className="border-l-2 border-gray-900 pl-4 py-1"
                    >
                      <span className="text-gray-900 font-medium">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-sm font-mono text-gray-600 mb-6 uppercase tracking-wider">
                  Frameworks & Tools
                </h3>
                <div className="space-y-3">
                  {skills.frameworks.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * index }}
                      className="border-l-2 border-gray-900 pl-4 py-1"
                    >
                      <span className="text-gray-900 font-medium">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="min-h-screen flex items-center justify-center p-8 border-b border-gray-200 bg-gray-50">
          <div className="max-w-6xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-gray-600 font-mono text-sm"
            >
              03. WORK
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 tracking-tight"
            >
              Featured Projects
            </motion.h2>
            <div className="space-y-12">
              {projects.slice(0, 4).map((project, index) => (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-l-2 border-gray-900 pl-8 py-4 hover:border-gray-600 transition-colors group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-gray-400 font-mono text-sm">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed font-light">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-sm font-mono text-gray-600 border-b border-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-6">
                    {project.links.code && (
                      <a
                        href={project.links.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 hover:text-gray-600 text-sm font-medium transition-colors border-b-2 border-gray-900 hover:border-gray-600"
                      >
                        View Code →
                      </a>
                    )}
                    {project.links.demo && project.links.demo !== "#" && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 hover:text-gray-600 text-sm font-medium transition-colors border-b-2 border-gray-900 hover:border-gray-600"
                      >
                        Live Demo →
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="min-h-screen flex items-center justify-center p-8">
          <div className="max-w-4xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-gray-600 font-mono text-sm"
            >
              04. CONTACT
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 tracking-tight"
            >
              Get In Touch
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-gray-900 pl-6 py-2">
                  <p className="text-sm font-mono text-gray-600 mb-2">EMAIL</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-gray-900 hover:text-gray-600 transition-colors font-medium"
                  >
                    {profile.email}
                  </a>
                </div>
                <div className="border-l-2 border-gray-900 pl-6 py-2">
                  <p className="text-sm font-mono text-gray-600 mb-2">PHONE</p>
                  <p className="text-gray-900 font-medium">{profile.phone}</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <div className="border-l-2 border-gray-900 pl-6 py-2">
                  <p className="text-sm font-mono text-gray-600 mb-2">GITHUB</p>
                  <a
                    href={`https://${profile.social.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 hover:text-gray-600 transition-colors font-medium"
                  >
                    @{profile.social.github.split("/").pop()}
                  </a>
                </div>
                <div className="border-l-2 border-gray-900 pl-6 py-2">
                  <p className="text-sm font-mono text-gray-600 mb-2">
                    LINKEDIN
                  </p>
                  <a
                    href={`https://${profile.social.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 hover:text-gray-600 transition-colors font-medium"
                  >
                    {profile.social.linkedin.split("/").pop()}
                  </a>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-20 pt-8 border-t border-gray-200 text-center"
            >
              <p className="text-gray-600 font-mono text-sm">
                © 2025 {profile.name}. All rights reserved.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};
