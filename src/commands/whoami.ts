export default function whoami(_args: string[], username?: string) {
    return username || "guest";
}
