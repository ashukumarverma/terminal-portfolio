"use client";

import { useState, useEffect, useRef } from "react";
import { WelcomeMessage } from "./terminal/WelcomeMessage";
import { handleCommand, handleKeyDown } from "./terminal/handlers";
import { CommandOutput } from "./terminal/types";

interface TerminalProps {
  onBack?: () => void;
}

const Terminal = ({ onBack }: TerminalProps) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Welcome message
    setHistory([
      {
        command: "init",
        output: <WelcomeMessage />,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Add to command history
    if (input.trim()) {
      setCommandHistory((prev) => [...prev, input.trim()]);
      setHistoryIndex(-1);
    }

    handleCommand(input, setHistory);
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    handleKeyDown(
      e,
      commandHistory,
      historyIndex,
      input,
      setHistoryIndex,
      setInput
    );
  };

  return (
    <div
      className="min-h-screen bg-black text-green-400 font-mono p-4 relative"
      onClick={() => inputRef.current?.focus()}
    >
      {onBack && (
        <button
          onClick={onBack}
          className="fixed top-4 right-4 z-50 px-4 py-2 bg-green-900/30 text-green-400 rounded border border-green-400/30 hover:bg-green-900/50 transition-colors"
        >
          ← Switch Mode
        </button>
      )}
      <div
        ref={terminalRef}
        className="max-w-5xl mx-auto pb-20 overflow-y-auto"
      >
        {history.map((item, index) => (
          <div key={index} className="mb-4">
            {item.command !== "init" && (
              <div className="flex items-center gap-2">
                <span className="text-green-400">guest@ashutosh:~$</span>
                <span className="text-white">{item.command}</span>
              </div>
            )}
            <div className="mt-2 text-sm">{item.output}</div>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className="text-green-400">guest@ashutosh:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="flex-1 bg-transparent outline-none text-white caret-green-400"
            autoFocus
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
};

export default Terminal;
