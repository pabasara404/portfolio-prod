import educationData from "../data/education.json";

const education = () => {
    if (!educationData || educationData.length === 0) {
        return "No education data found.";
    }

    let output = "🎓 Education Details:\n\n";

    educationData.forEach((edu, index) => {
        output += `#${index + 1}\n`;
        output += `Title        : ${edu.title}\n`;
        output += `Institute    : ${edu.institute}\n`;
        output += `Duration     : ${edu.duration}\n`;
        output += `Environment  : ${edu.work_environment}\n`;
        output += `Skills       : ${edu.skills.join(", ")}\n`;
        output += `----------------------------------------\n`;
    });

    return output;
};

export default education;
