export default function downloadcv() {
    const fileUrl = "/Pabasara_Software_Engineer_CV.pdf";

    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "Pabasara_Sewwandi_Kurera_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return "Downloading CV... If the download does not start, check your browser pop-up settings.";
}
