interface PromptProps {
    username: string;
}

const Prompt = ({ username }: PromptProps) => {
    return <span className="text-[#C4B5FD] mr-2">{username}@pabasaraOS:~$</span>;
};

export default Prompt;