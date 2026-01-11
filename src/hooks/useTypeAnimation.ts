import { useState, useEffect } from "react";

export function useTypeAnimation(lines: string[], lineDelay = 50, charDelay = 20) {
    const [displayedLines, setDisplayedLines] = useState<string[]>([]);
    const [currentLineIndex, setCurrentLineIndex] = useState(0);
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        if (!lines.length) {
            setIsDone(true);
            return;
        }

        // If we haven't started this line yet, initialize it
        if (displayedLines.length <= currentLineIndex) {
            setDisplayedLines((prev) => [...prev, ""]);
            return;
        }

        const currentLine = lines[currentLineIndex];
        const currentText = displayedLines[currentLineIndex];

        // If current line is complete
        if (currentText.length >= currentLine.length) {
            // Wait before moving to next line
            const timeout = setTimeout(() => {
                if (currentLineIndex + 1 < lines.length) {
                    setCurrentLineIndex(currentLineIndex + 1);
                } else {
                    setIsDone(true);
                }
            }, lineDelay);
            return () => clearTimeout(timeout);
        }

        // Type next character
        const timeout = setTimeout(() => {
            setDisplayedLines((prev) => {
                const copy = [...prev];
                copy[currentLineIndex] = currentLine.substring(0, currentText.length + 1);
                return copy;
            });
        }, charDelay);

        return () => clearTimeout(timeout);
    }, [lines, lineDelay, charDelay, currentLineIndex, displayedLines]);

    return { displayedLines, isDone, currentLineIndex };
}