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
        <div className="flex flex-wrap gap-2 p-2 border-t border-[#2E2A4F] bg-[#1C1930]">
            {QUICK_COMMANDS.map(cmd => (
                <button
                    key={cmd}
                    onClick={() => onSelect(cmd)}
                    className="px-3 py-1 text-[#DDD6FE] bg-[#12101F] border border-[#2E2A4F] rounded-full text-sm active:bg-[#2E2A4F]"
                >
                    {cmd}
                </button>
            ))}
        </div>
    );
}
