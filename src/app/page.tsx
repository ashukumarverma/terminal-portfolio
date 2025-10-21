"use client";

import { useState } from "react";
import Terminal from "@/components/Terminal";
import { ProfileSelector } from "@/components/ProfileSelector";
import { RecruiterView } from "@/components/RecruiterView";
import { GuestView } from "@/components/GuestView";

export default function Home() {
  const [selectedProfile, setSelectedProfile] = useState<
    "developer" | "recruiter" | "guest" | null
  >(null);

  const handleBack = () => {
    setSelectedProfile(null);
  };

  if (selectedProfile === null) {
    return <ProfileSelector onSelect={setSelectedProfile} />;
  }

  if (selectedProfile === "developer") {
    return <Terminal onBack={handleBack} />;
  }

  if (selectedProfile === "recruiter") {
    return <RecruiterView onBack={handleBack} />;
  }

  if (selectedProfile === "guest") {
    return <GuestView onBack={handleBack} />;
  }

  return null;
}
