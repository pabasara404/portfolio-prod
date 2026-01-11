export default function cowsay(args: string[]) {
    const message = args.join(" ") || "Hello";

    return `
  ${"_".repeat(message.length + 2)}
 < ${message} >
  ${"-".repeat(message.length + 2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`;
}
