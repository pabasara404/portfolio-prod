export default function help() {
    return `---------------------------------------------------------------------------------------------\n
Available commands:

Basics:
- about            About me
- help             Show this help menu
- clear            Clear the terminal
- logout           Log in with a different user

Profile:
- education        Educational background
- experience       Professional experience
- skills           Technical skills
- projects         Projects with links

CV & Files:
- downloadcv       Download my CV as PDFdownload
- cat <file>       Display file contents (try: cat cv.pdf)
- ls               List files
- pwd              Show current directory
- tree             Show directory tree

System:
- whoami           Show current user
- uname -a         System information
- date             Current system date/time

Contact:
- contact          Contact information
\n---------------------------------------------------------------------------------------------
`.trim();
}
