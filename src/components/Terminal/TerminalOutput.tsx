
interface Props {
    text: string;
    animate?: boolean;
}

const TerminalOutput = ({ text }: Props) => {
    const parts = text.split(/(https?:\/\/[^\s]+)/g); // Split URLs
    return (
        <div className="whitespace-pre-wrap">
            {parts.map((part, idx) =>
                part.match(/https?:\/\/[^\s]+/) ? (
                    <a
                        key={idx}
                        href={part}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C4B5FD] underline"
                    >
                        {part}
                    </a>
                ) : (
                    part
                )
            )}
        </div>
    );
};


export default TerminalOutput;