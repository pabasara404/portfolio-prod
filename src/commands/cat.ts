// src/commands/cat.ts
export default function cat(args: string[] = []) {
    const file = args.join(" ");

    if (!file) {
        return "cat: missing file operand";
    }

    if (file === "cv.pdf") {
        return `---------------------------------------------------------------------------------------------\n
        ===== CV =====
Name: Pabasara Kurera
Role: Full Stack Engineer (AI / Backend)

View / Download:
[CV PDF](/Pabasara_Software_Engineer_CV.pdf)

Tip: use \`downloadcv\` to download directly\n---------------------------------------------------------------------------------------------`;
    }

    if (file === "secrets.txt") {
        return `---------------------------------------------------------------------------------------------\n
        Congratulations! You found the secret file! This contains the easter eggs.
This is not a real Linux system, but it pretends well 👀

Try these commands:

• pwd        – Where am I really?
• tree       – Explore the fake filesystem
• whoami     – Identity crisis
• uname      – Totally legit system info
• date       – Time is real. Mostly.
• sudo       – Power corrupts(try sudo hire pabasara)
• rm -rf /   – Dangerous curiosity
• yes        – Infinite enthusiasm
• forkbomb   – Do NOT try this at home
• cowsay     – Because Linux
• npm        – JavaScript never rests

Hint: Some commands bite back 🐍\n---------------------------------------------------------------------------------------------`;
    }

    if (file === "README.md") {
        return `---------------------------------------------------------------------------------------------\n==============================
PABASARA'S PORTFOLIO TERMINAL
==============================

This is an interactive terminal-style portfolio.

• Not a real Linux shell
• No real filesystem
• No destructive commands
• Plenty of easter eggs

Why?
Because scrolling portfolios are boring.

Try:
help
about
projects
skills\n---------------------------------------------------------------------------------------------`;
    }

    return `cat: ${file}: No such file`;
}
