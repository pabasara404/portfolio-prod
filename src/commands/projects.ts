import projectsData from "../data/projects.json";

export default function projects() {
    try {
        let output = "\n💻 My Projects\n=======================================================================================\n";
        projectsData.forEach((p: any) => {
            output += `\n🔹 ${p.title}\n`;
            output += `   Organization: ${p.organization}\n`;
            output += `   Description: ${p.description}\n`;
            output += `   Skills: ${p.skills.join(", ")}\n`;
            if (p.link) output += `   Link: ${p.link}\n`;
            output += "---------------------------------------------------------------------------------------------\n";
        });
        return output;
    } catch (err) {
        return "⚠️ Error loading projects data.";
    }
}
