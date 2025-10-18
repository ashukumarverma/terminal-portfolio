export interface CommandOutput {
    command: string;
    output: React.ReactElement | string;
    timestamp: string;
}

export interface TerminalState {
    input: string;
    history: CommandOutput[];
    commandHistory: string[];
    historyIndex: number;
}
