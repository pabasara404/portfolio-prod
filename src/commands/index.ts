import about from "./about";
import help from "./help";
import clear from "./clear";
import logout from "./logout";
import education from "./education";
import skills from "./skills";
import projects from "./projects";
import cd from "./no";
import tree from "./tree.ts";
import downloadcv from "./downloadcv.ts";
import cat from "./cat.ts";
import whoami from "./whoami";
import uname from "./uname";
import date from "./date";
import experience from "./experience";
import contact from "./contact";
import certifications from "./certifications";
import sudo from "./sudo";
import rm from "./rm";
import yes from "./yes";
import ls from "./ls";
import pwd from "./pwd";
import cowsay from "./cowsay.ts";
import npm from "./npm.ts";

export const commands: Record<string, any> = {
    about,
    help,
    clear,
    logout,
    education,
    skills,
    projects,
    ls,
    pwd,
    tree,
    cd,
    downloadcv,
    cat,
    whoami,
    uname,
    date,
    experience,
    contact,
    certifications,
    sudo,
    rm,
    yes,
    cowsay,
    npm
};