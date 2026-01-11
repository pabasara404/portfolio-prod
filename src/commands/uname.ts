export default function uname(args: string[] = []) {
    if (args.includes("-a")) {
        return "Linux portfolio 6.6.0-x86_64 #1 SMP PREEMPT_DYNAMIC";
    }
    return "Linux";
}
