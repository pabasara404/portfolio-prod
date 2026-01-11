import cowsay from "../commands/cowsay";
import forkbomb from "../commands/forkbomb";
import npm from "../commands/npm";
import historyCmd from "../commands/history";

export function parseCommand(
    input: string,
    history: string[] = []
) {
    const trimmed = input.trim();

    // Fork bomb patterns
    if (
        trimmed === "forkbomb" ||
        trimmed === ":(){ :|:& };:"
    ) {
        return forkbomb();
    }

    const [cmd, ...args] = trimmed.split(" ");

    switch (cmd) {
        case "cowsay":
            return cowsay(args);

        case "history":
            return historyCmd(history);

        case "npm":
            return npm(args);

        default:
            return `Command not found: ${cmd}`;
    }
}
