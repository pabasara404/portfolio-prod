import { useState, useEffect } from "react";

interface TypingEffectProps {
    text: string;
    speed?: number;
    onDone?: () => void;
}

const TypingEffect = ({ text, speed = 20, onDone }: TypingEffectProps) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText((prev) => prev + text.charAt(index));
            index++;
            if (index === text.length) {
                clearInterval(interval);
                onDone && onDone();
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed, onDone]);

    return <span className="whitespace-pre-wrap">{displayedText}</span>;
};

export default TypingEffect;
