interface Props {
    onSelect: (cmd: string) => void;
}

const QUICK_COMMANDS = [
    "help",
    "about",
    "experience",
    "skills",
    "projects",
    "downloadcv",
    "contact"
];

export default function MobileCommandBar({ onSelect }: Props) {
    return (
        <div className="flex flex-wrap gap-2 p-2 border-t border-green-600 bg-black">
            {QUICK_COMMANDS.map(cmd => (
                <button
                    key={cmd}
                    onClick={() => onSelect(cmd)}
                    className="px-3 py-1 text-green-400 border border-green-600 rounded text-sm"
                >
                    {cmd}
                </button>
            ))}
        </div>
    );
}
