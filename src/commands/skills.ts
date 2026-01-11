import skillsData from "../data/skills.json";

export default function skills() {
    try {
        let output = "\n💡 My Technical Skills\n";
        output += "==========================================================================================\n";

        for (const [category, skillList] of Object.entries(skillsData)) {
            output += `\n📂 ${category}\n`;
            output += (skillList as string[]).map((s) => `   • ${s}`).join("\n") + "\n";
        }

        output += "==========================================================================================\n";
        return output;
    } catch (error) {
        return "⚠️  Error loading skills data.";
    }
}
