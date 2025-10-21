"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";

interface RecruiterViewProps {
  onBack: () => void;
}

export const RecruiterView = ({ onBack }: RecruiterViewProps) => {
  const [activeSection, setActiveSection] = useState("about");

  const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {profile.name}
              </h1>
              <p className="text-lg text-gray-600">{profile.role}</p>
            </div>
            <button
              onClick={onBack}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
            >
              ← Switch Mode
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-[88px] z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto space-x-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`
                  px-4 py-3 font-medium whitespace-nowrap transition-colors
                  ${
                    activeSection === section.id
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }
                `}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeSection === "about" && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                About Me
              </h2>
              <div className="space-y-4">
                <div>
                  <span className="font-semibold text-gray-700">Location:</span>{" "}
                  <span className="text-gray-600">{profile.location}</span>
                </div>
                <div>
                  <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">
                    Interests:
                  </span>{" "}
                  <span className="text-gray-600">
                    {profile.interests.join(", ")}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeSection === "experience" && (
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {exp.role}
                      </h3>
                      <p className="text-lg text-blue-600">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">{exp.duration}</p>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="font-semibold text-gray-700 mb-2">
                      Technologies:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700 mb-2">
                      Key Responsibilities:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "education" && (
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-blue-600 mb-2">
                    {edu.institution}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">{edu.duration}</p>
                    <p className="text-green-600 font-semibold">{edu.grade}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "skills" && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.languages.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-4 py-2 bg-green-100 text-green-800 rounded-lg font-medium"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Libraries/Frameworks
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.frameworks.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Tools/Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.tools.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-4 py-2 bg-purple-100 text-purple-800 rounded-lg font-medium"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Core Subjects
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="px-4 py-2 bg-orange-100 text-orange-800 rounded-lg font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "projects" && (
            <div className="space-y-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="mb-4">
                    <p className="font-semibold text-gray-700 mb-2">
                      Tech Stack:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="font-semibold text-gray-700 mb-2">
                      Features:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-3">
                    {project.links.code && (
                      <a
                        href={project.links.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        View Code
                      </a>
                    )}
                    {project.links.demo && project.links.demo !== "#" && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "achievements" && (
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                      {achievement.title}
                    </h3>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                      {achievement.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">
                    {achievement.description}
                  </p>
                  <p className="text-sm text-gray-500">
                    {achievement.year || achievement.date}
                  </p>
                  {achievement.link && (
                    <a
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-blue-600 hover:underline"
                    >
                      View Details →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeSection === "certifications" && (
            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-blue-600 mb-2">Issued by: {cert.issuer}</p>
                  <p className="text-gray-600 text-sm mb-2">
                    Date: {cert.date}
                  </p>
                  {cert.credentialId && (
                    <p className="text-gray-500 text-sm mb-3">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {cert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
                    >
                      View Certificate
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeSection === "contact" && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                Get In Touch
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600">✉</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Email</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600">☎</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Phone</p>
                      <p className="text-gray-600">{profile.phone}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <a
                    href={`https://${profile.social.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded-lg transition-colors"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <span>GH</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">GitHub</p>
                      <p className="text-blue-600">
                        {profile.social.github.split("/").pop()}
                      </p>
                    </div>
                  </a>
                  <a
                    href={`https://${profile.social.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded-lg transition-colors"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600">in</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">LinkedIn</p>
                      <p className="text-blue-600">
                        {profile.social.linkedin.split("/").pop()}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};
