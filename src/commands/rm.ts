export default function rm(args: string[] = []) {
    if (args.join(" ") === "-rf /") {
        return "Nice try 🙂";
    }
    return "rm: operation not permitted";
}
