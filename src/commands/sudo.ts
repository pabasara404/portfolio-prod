export default function sudo(args: string[] = []) {
    if (args.join(" ") === "hire pabasara") {
        window.open(
            "https://www.linkedin.com/in/pabasara-sewwandi-kurera-475908210/",
            "_blank"
        );
        return "Permission granted. Redirecting to LinkedIn...";
    }
    return "sudo: permission denied";
}
