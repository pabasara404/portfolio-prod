export default function npm(args: string[]) {
    if (args[0] === "install" || args[0] === "i") {
        return `
added 1337 packages in 2.3s

✔ audited 143 packages
✔ found 0 vulnerabilities
✔ one purfect candidate found 😎 
`;
    }

    return `npm: unknown command "${args.join(" ")}"`;
}
