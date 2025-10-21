"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ProfileSelectorProps {
  onSelect: (profile: "developer" | "recruiter" | "guest") => void;
}

export const ProfileSelector = ({ onSelect }: ProfileSelectorProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedProfile, setSelectedProfile] = useState<string>("developer");

  const profiles = useMemo(
    () => [
      {
        id: "developer",
        title: "Developer",
        subtitle: "Terminal Interface",
        username: "developer",
      },
      {
        id: "recruiter",
        title: "HR / Recruiter",
        subtitle: "Professional View",
        username: "recruiter",
      },
      {
        id: "guest",
        title: "Guest",
        subtitle: "Interactive Experience",
        username: "guest",
      },
    ],
    []
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = profiles.findIndex((p) => p.id === selectedProfile);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % profiles.length;
        setSelectedProfile(profiles[nextIndex].id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIndex =
          currentIndex === 0 ? profiles.length - 1 : currentIndex - 1;
        setSelectedProfile(profiles[prevIndex].id);
      } else if (e.key === "Enter") {
        e.preventDefault();
        onSelect(selectedProfile as "developer" | "recruiter" | "guest");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProfile, onSelect, profiles]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#02121f] flex flex-col items-center justify-between p-8 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Top section - Date and Time */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 mt-8"
      >
        <div className="text-white text-6xl md:text-7xl font-light mb-2 tracking-wide">
          {formatTime(currentTime)}
        </div>
        <div className="text-white/70 text-lg md:text-xl">
          {formatDate(currentTime)}
        </div>
      </motion.div>

      {/* Middle section - Linux Logo and Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center z-10 flex flex-col items-center"
      >
        <div className="mb-8 text-white font-mono text-xs md:text-sm leading-tight">
          <Image src="/linux.svg" alt="Linux" width={100} height={100} />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          Ashutosh Kumar
        </h1>
        <p className="text-white/80 text-lg md:text-xl mb-2">
          Full Stack Developer
        </p>
        <p className="text-white/60 text-sm">Select a session to continue</p>
      </motion.div>

      {/* Bottom section - User profiles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md z-10 mb-8"
      >
        <div className="space-y-3">
          {profiles.map((profile) => (
            <motion.div
              key={profile.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSelectedProfile(profile.id);
                setTimeout(() => {
                  onSelect(profile.id as "developer" | "recruiter" | "guest");
                }, 300);
              }}
              className={`
                cursor-pointer rounded-lg p-4 transition-all duration-300
                ${
                  selectedProfile === profile.id
                    ? "bg-white/20 border-2 border-white/50"
                    : "bg-white/10 border-2 border-white/20 hover:bg-white/15"
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`
                    w-12 h-12 rounded-full flex items-center justify-center
                    ${
                      selectedProfile === profile.id
                        ? "bg-white/30"
                        : "bg-white/20"
                    }
                  `}
                  >
                    <span className="text-white text-2xl font-bold">
                      {profile.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-lg">
                      {profile.title}
                    </div>
                    <div className="text-white/70 text-sm">
                      {profile.subtitle}
                    </div>
                  </div>
                </div>
                {selectedProfile === profile.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-white"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-6 text-white/50 text-sm"
        >
          <p>Press Enter or Click to continue</p>
        </motion.div>
      </motion.div>
    </div>
  );
};
