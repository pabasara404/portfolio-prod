import { useState, useEffect, useRef } from "react";

interface Props {
    text: string;
    speed?: number; // ms per character
    onDone?: () => void; // optional callback when typing is done
}

const AnimatedOutput = ({ text, speed = 20, onDone }: Props) => {
    const [displayedText, setDisplayedText] = useState("");
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i + 1));
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                onDone?.();
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed, onDone]);

    // Auto-scroll as text is being typed
    useEffect(() => {
        if (elementRef.current) {
            elementRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
        }
    }, [displayedText]);

    // Parse text for both regular URLs and custom link format [text](url)
    const parseLinks = (text: string) => {
        const parts: (string | React.JSX.Element)[] = [];
        let lastIndex = 0;

        // Match both [text](url) format and regular URLs
        const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s]+)/g;
        let match;
        let keyIndex = 0;

        while ((match = linkRegex.exec(text)) !== null) {
            // Add text before the link
            if (match.index > lastIndex) {
                parts.push(text.slice(lastIndex, match.index));
            }

            if (match[1] && match[2]) {
                // Custom format: [text](url)
                parts.push(
                    <a
                        key={keyIndex++}
                        href={match[2]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C4B5FD] underline decoration-[#6D28D9] underline-offset-2 hover:text-white"
                    >
                        {match[1]}
                    </a>
                );
            } else if (match[3]) {
                // Regular URL
                parts.push(
                    <a
                        key={keyIndex++}
                        href={match[3]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C4B5FD] underline decoration-[#6D28D9] underline-offset-2 hover:text-white"
                    >
                        {match[3]}
                    </a>
                );
            }

            lastIndex = match.index + match[0].length;
        }

        // Add remaining text after the last link
        if (lastIndex < text.length) {
            parts.push(text.slice(lastIndex));
        }

        return parts.length > 0 ? parts : [text];
    };

    const parsedContent = parseLinks(displayedText);

    return (
        <div ref={elementRef} className="whitespace-pre-wrap">
            {parsedContent}
        </div>
    );
};

export default AnimatedOutput;