export default function whoami(args: string[], username?: string) {
    return username || "guest";
}
