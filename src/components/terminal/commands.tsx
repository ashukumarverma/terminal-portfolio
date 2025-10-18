import React from "react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";

// Command aliases mapping
export const aliases: Record<string, string> = {
  h: "help",
  "?": "help",
  abt: "about",
  edu: "education",
  exp: "experience",
  work: "experience",
  sk: "skills",
  proj: "projects",
  cert: "certifications",
  certs: "certifications",
  ach: "achievements",
  con: "contact",
  cls: "clear",
  c: "clear",
};

export const commands: Record<string, () => React.ReactElement | string> = {
  help: () => (
    <div className="space-y-3">
      <p className="text-yellow-400 font-bold text-lg">Available Commands:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-4">
        <div>
          <span className="text-green-400">help</span>{" "}
          <span className="text-purple-400 text-sm">(h, ?)</span>
          <span className="text-gray-400"> - Show commands</span>
        </div>
        <div>
          <span className="text-green-400">about</span>{" "}
          <span className="text-purple-400 text-sm">(abt)</span>
          <span className="text-gray-400"> - Learn about me</span>
        </div>
        <div>
          <span className="text-green-400">education</span>{" "}
          <span className="text-purple-400 text-sm">(edu)</span>
          <span className="text-gray-400"> - Educational background</span>
        </div>
        <div>
          <span className="text-green-400">experience</span>{" "}
          <span className="text-purple-400 text-sm">(exp, work)</span>
          <span className="text-gray-400"> - Work experience</span>
        </div>
        <div>
          <span className="text-green-400">skills</span>{" "}
          <span className="text-purple-400 text-sm">(sk)</span>
          <span className="text-gray-400"> - Technical skills</span>
        </div>
        <div>
          <span className="text-green-400">projects</span>{" "}
          <span className="text-purple-400 text-sm">(proj)</span>
          <span className="text-gray-400"> - Browse projects</span>
        </div>
        <div>
          <span className="text-green-400">certifications</span>{" "}
          <span className="text-purple-400 text-sm">(cert, certs)</span>
          <span className="text-gray-400"> - View certifications</span>
        </div>
        <div>
          <span className="text-green-400">achievements</span>{" "}
          <span className="text-purple-400 text-sm">(ach)</span>
          <span className="text-gray-400"> - View achievements</span>
        </div>
        <div>
          <span className="text-green-400">contact</span>{" "}
          <span className="text-purple-400 text-sm">(con)</span>
          <span className="text-gray-400"> - Contact info</span>
        </div>
        <div>
          <span className="text-green-400">clear</span>{" "}
          <span className="text-purple-400 text-sm">(cls, c)</span>
          <span className="text-gray-400"> - Clear terminal</span>
        </div>
        <div>
          <span className="text-green-400">whoami</span>
          <span className="text-gray-400"> - Display current user</span>
        </div>
        <div>
          <span className="text-green-400">date</span>
          <span className="text-gray-400"> - Show date/time</span>
        </div>
        <div className="md:col-span-2">
          <span className="text-green-400">echo [text]</span>
          <span className="text-gray-400"> - Print text to terminal</span>
        </div>
      </div>
      <div className="mt-4 pl-4 text-sm">
        <p className="text-cyan-400">
          Tip: You can use aliases (shown in{" "}
          <span className="text-purple-400">purple</span>) for faster typing!
        </p>
      </div>
    </div>
  ),

  about: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">$ cat about.txt</p>
      <div className="pl-4 space-y-2">
        <p>
          <span className="text-green-400">Name:</span> {profile.name}
        </p>
        <p>
          <span className="text-green-400">Role:</span> {profile.role}
        </p>
        <p>
          <span className="text-green-400">Location:</span> {profile.location}
        </p>
        <p className="mt-4">
          <span className="text-yellow-400">Bio:</span>
        </p>
        <p className="text-gray-300 pl-4">{profile.bio}</p>
        <p className="mt-4">
          <span className="text-yellow-400">Interests:</span>{" "}
          {profile.interests.join(", ")}
        </p>
      </div>
    </div>
  ),

  education: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">$ cat education.json | jq .</p>
      <div className="pl-4 space-y-4">
        {education.map((edu, index) => (
          <div
            key={index}
            className={`border-l-2 ${
              index === 0 ? "border-green-400" : "border-blue-400"
            } pl-4`}
          >
            <p className="text-yellow-400">{edu.degree}</p>
            <p className="text-gray-400">{edu.institution}</p>
            <p className="text-gray-500">{edu.duration}</p>
            <p className="text-green-400 text-sm">{edu.grade}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  experience: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">
        $ git log --work-tree=experience --all
      </p>
      <div className="pl-4 space-y-4">
        {experience.map((exp, index) => (
          <div key={index} className="border-l-4 border-green-400 pl-4 py-2">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <p className="text-yellow-400 font-bold">{exp.company}</p>
                <p className="text-cyan-400">{exp.role}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">{exp.duration}</p>
                <span className="text-xs bg-purple-900/30 text-purple-400 px-2 py-1 rounded border border-purple-400/30">
                  {exp.type}
                </span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-gray-400 text-sm font-semibold mb-2">
                Tech Stack:
              </p>
              <div className="flex flex-wrap gap-1 mb-3">
                {exp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded border border-blue-400/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-gray-400 text-sm font-semibold mb-2">
                Key Responsibilities:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  skills: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">$ ls -la ~/skills/</p>
      <div className="pl-4 space-y-3">
        <div>
          <p className="text-yellow-400">Languages:</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.languages.map((skill) => (
              <span
                key={skill.name}
                className="bg-green-900/30 text-green-400 px-3 py-1 rounded border border-green-400/30 text-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-yellow-400">Libraries/Frameworks:</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.frameworks.map((skill) => (
              <span
                key={skill.name}
                className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded border border-blue-400/30 text-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-yellow-400">Tools/Technologies:</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.tools.map((skill) => (
              <span
                key={skill.name}
                className="bg-purple-900/30 text-purple-400 px-3 py-1 rounded border border-purple-400/30 text-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-yellow-400">Core Subjects:</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.subjects.map((subject) => (
              <span
                key={subject}
                className="bg-orange-900/30 text-orange-400 px-3 py-1 rounded border border-orange-400/30 text-sm"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  ),

  projects: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">
        $ git log --all --graph --oneline
      </p>
      <div className="pl-4 space-y-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`border-l-4 ${
              index === 0 ? "border-green-400" : "border-blue-400"
            } pl-4 py-2`}
          >
            <p className="text-yellow-400 font-bold">{project.name}</p>
            <p className="text-gray-400 text-sm mt-1">{project.description}</p>
            <div className="mt-2">
              <p className="text-cyan-400 text-sm">Tech Stack:</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-purple-900/30 text-purple-400 px-2 py-1 rounded border border-purple-400/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-2">
              <p className="text-cyan-400 text-sm">Features:</p>
              <ul className="list-disc list-inside text-gray-300 text-sm mt-1 space-y-1">
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="flex gap-3 mt-3">
              {project.links.code && (
                <a
                  href={project.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 text-sm"
                >
                  → View Code
                </a>
              )}
              {project.links.demo && project.links.demo !== "#" && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 text-sm"
                >
                  → Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  achievements: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">
        $ cat achievements.log | grep -E &quot;(SUCCESS|AWARD)&quot;
      </p>
      <div className="pl-4 space-y-4">
        {achievements.map((achievement, index) => (
          <div key={index} className="border-l-4 border-yellow-400 pl-4 py-2">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div className="flex-1">
                <p className="text-yellow-400 font-bold">{achievement.title}</p>
                <p className="text-gray-300 text-sm mt-1">
                  {achievement.description}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs bg-yellow-900/30 text-yellow-400 px-2 py-1 rounded border border-yellow-400/30">
                    {achievement.category}
                  </span>
                  <span className="text-gray-500 text-xs">
                    {achievement.year || achievement.date}
                  </span>
                </div>
                {achievement.link && (
                  <a
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 text-sm mt-2 inline-block"
                  >
                    → View Details
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  certifications: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">
        $ find ~/certifications -type f -name &quot;*.cert&quot; | xargs cat
      </p>
      <div className="pl-4 space-y-4">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className={`border-l-4 ${
              index % 2 === 0 ? "border-cyan-400" : "border-blue-400"
            } pl-4 py-2`}
          >
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div className="flex-1">
                <p className="text-yellow-400 font-bold">{cert.title}</p>
                <p className="text-gray-400 text-sm mt-1">
                  Issued by:{" "}
                  <span className="text-cyan-400">{cert.issuer}</span>
                </p>
                <p className="text-gray-500 text-xs mt-1">Date: {cert.date}</p>
                {cert.credentialId && (
                  <p className="text-gray-500 text-xs mt-1">
                    Credential ID: {cert.credentialId}
                  </p>
                )}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded border border-green-400/30"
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
                    className="text-blue-400 hover:text-blue-300 text-sm mt-2 inline-block"
                  >
                    → View Certificate
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  contact: () => (
    <div className="space-y-3">
      <p className="text-cyan-400 font-bold">
        $ cat contact.sh && bash contact.sh
      </p>
      <div className="pl-4 space-y-3">
        <p className="text-yellow-400">Let&apos;s Connect!</p>
        <div className="space-y-2">
          <p>
            <span className="text-green-400">Email:</span>{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-blue-400 hover:text-blue-300 underline"
            >
              {profile.email}
            </a>
          </p>
          <p>
            <span className="text-green-400">Phone:</span>{" "}
            <span className="text-gray-300">{profile.phone}</span>
          </p>
          <p>
            <span className="text-green-400">GitHub:</span>{" "}
            <a
              href={`https://${profile.social.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              {profile.social.github}
            </a>
          </p>
          <p>
            <span className="text-green-400">LinkedIn:</span>{" "}
            <a
              href={`https://${profile.social.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              {profile.social.linkedin}
            </a>
          </p>
          <p>
            <span className="text-green-400">LeetCode:</span>{" "}
            <a
              href={`https://${profile.social.leetcode}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              {profile.social.leetcode}
            </a>
          </p>
        </div>
      </div>
    </div>
  ),

  whoami: () => (
    <p className="text-green-400">guest@ashutosh-portfolio ~ {profile.role}</p>
  ),

  date: () => <p className="text-gray-300">{new Date().toString()}</p>,

  clear: () => "",
};
