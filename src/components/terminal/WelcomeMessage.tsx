import React from "react";
import { profile } from "@/data/profile";

export const WelcomeMessage = () => (
  <div className="space-y-2">
    <pre className="text-green-400">
      {`
 █████╗ ███████╗██╗  ██╗██╗   ██╗████████╗ ██████╗ ███████╗██╗  ██╗
██╔══██╗██╔════╝██║  ██║██║   ██║╚══██╔══╝██╔═══██╗██╔════╝██║  ██║
███████║███████╗███████║██║   ██║   ██║   ██║   ██║███████╗███████║
██╔══██║╚════██║██╔══██║██║   ██║   ██║   ██║   ██║╚════██║██╔══██║
██║  ██║███████║██║  ██║╚██████╔╝   ██║   ╚██████╔╝███████║██║  ██║
╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝    ╚═╝    ╚═════╝ ╚══════╝╚═╝  ╚═╝
`}
    </pre>
    <p className="text-cyan-400">
      Welcome to {profile.name}&apos;s Portfolio Terminal v1.0.0
    </p>
    <p className="text-gray-400">
      Type <span className="text-green-400">&apos;help&apos;</span> or{" "}
      <span className="text-purple-400">&apos;h&apos;</span> to see available
      commands
    </p>
    <p className="text-yellow-400 text-sm">
      Tip: Use <span className="text-purple-400">short aliases</span> for faster
      navigation!
    </p>
  </div>
);
