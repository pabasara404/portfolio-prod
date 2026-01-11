interface PromptProps {
    username: string;
}

const Prompt = ({ username }: PromptProps) => {
    return <span className="text-green-500 mr-2">{username}@portfolio:~$</span>;
};

export default Prompt;