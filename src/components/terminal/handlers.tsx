import React from "react";
import { commands, aliases } from "./commands";
import { CommandOutput } from "./types";

export const handleCommand = (
  cmd: string,
  setHistory: React.Dispatch<React.SetStateAction<CommandOutput[]>>
) => {
  const trimmedCmd = cmd.trim();
  const [commandInput, ...args] = trimmedCmd.split(" ");

  if (!trimmedCmd) return;

  // Resolve alias to actual command
  const command = aliases[commandInput] || commandInput;

  if (command === "clear") {
    setHistory([]);
    return;
  }

  let output: React.ReactElement | string;

  if (command === "echo") {
    output = <p className="text-gray-300">{args.join(" ")}</p>;
  } else if (commands[command]) {
    output = commands[command]();
  } else {
    output = (
      <p className="text-red-400">
        Command not found: {commandInput}. Type &apos;help&apos; or
        &apos;h&apos; for available commands.
      </p>
    );
  }

  setHistory((prev) => [
    ...prev,
    {
      command: trimmedCmd,
      output,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
};

export const handleKeyDown = (
  e: React.KeyboardEvent,
  commandHistory: string[],
  historyIndex: number,
  input: string,
  setHistoryIndex: React.Dispatch<React.SetStateAction<number>>,
  setInput: React.Dispatch<React.SetStateAction<string>>
) => {
  if (e.key === "ArrowUp") {
    e.preventDefault();
    if (commandHistory.length > 0) {
      const newIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);
    }
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (historyIndex !== -1) {
      const newIndex = historyIndex + 1;
      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    }
  } else if (e.key === "Tab") {
    e.preventDefault();
    const availableCommands = [
      ...Object.keys(commands),
      ...Object.keys(aliases),
    ];
    const matches = availableCommands.filter((cmd) => cmd.startsWith(input));
    if (matches.length === 1) {
      setInput(matches[0]);
    } else if (matches.length > 1) {
      // Show all matching commands if multiple matches
      const sortedMatches = matches.sort();
      console.log("Possible completions:", sortedMatches.join(", "));
    }
  }
};
