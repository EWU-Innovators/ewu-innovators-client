import type {
  AchievementItem,
  DomainItem,
  FaqItem,
  FloatingContactItem,
  NavLinkItem,
  PostItem,
  ProjectItem,
  StackTrackItem,
  TerminalLine,
} from "@/types/home.types";

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", sectionId: "top" },
  { label: "Our Team", href: "/team", sectionId: "team" },
  { label: "Achievement", href: "/achievements", sectionId: "wins" },
  { label: "Blog", href: "/blogs", sectionId: "blogs" },
  { label: "Project", href: "/projects", sectionId: "projects" },
];

export const HERO_PHRASES: string[] = [
  "We Build.",
  "We Research.",
  "We Compete.",
];

export const MARQUEE_ITEMS: string[] = [
  "Web apps",
  "Mobile apps",
  "Cyber security",
  "Robotics",
];

export const MANIFESTO_TEXT =
  "We are students who treat every semester like a launch window. We turn ideas into working systems. From software engineering and cybersecurity to robotics and applied research, we learn by building, experiment through challenges, and pursue solutions that create meaningful impact.";

export const DOMAIN_ITEMS: DomainItem[] = [
  {
    glyph: "</>",
    titleLines: ["Web", "applications"],
    description:
      "Engineering scalable, accessible web platforms and digital systems that address real-world needs.",
    tags: ["React", "Next.js", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    glyph: "app",
    titleLines: ["Mobile", "applications"],
    description:
      "Developing cross-platform mobile experiences that connect users with practical digital solutions.",
    tags: ["Flutter", "React Native", "Java", "Kotlin"],
  },
  {
    glyph: "sudo",
    titleLines: ["Cyber", "security"],
    description:
      "Researching application security, network defense, vulnerability assessment, and digital forensics through controlled environments.",
    tags: ["CTF", "Pen testing", "Network defense"],
  },
  {
    glyph: "bot",
    titleLines: ["Robotics"],
    description:
      "Designing autonomous robotic systems through embedded engineering, intelligent control, and real-world experimentation.",
    tags: ["Arduino", "ROS", "Embedded C", "Vision"],
  },
];

export const TERMINAL_LINES: TerminalLine[] = [
  { text: "whoami", variant: "cmd" },
  { text: "ewu-innovators / security-lab", variant: "out" },
  { text: "nmap -sV test-server.lab", variant: "cmd" },
  { text: "22/tcp   open  ssh      OpenSSH 9.2", variant: "out" },
  { text: "80/tcp   open  http     outdated CMS found", variant: "out" },
  { text: "python exploit_check.py --target lab", variant: "cmd" },
  { text: "[+] weak admin password found in lab sandbox", variant: "ok" },
  { text: "[+] report saved. Patch plan ready.", variant: "ok" },
];

export const SPRINT_BAR_HEIGHTS: string[] = [
  "30%",
  "48%",
  "40%",
  "72%",
  "60%",
  "100%",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is EWU Innovators and what does the community do?",
    answer:
      "EWU Innovators is a student-led engineering and research collective at East West University focused on building real-world software, hardware prototypes, and competing in national and international tech contests.",
  },
  {
    question: "Which technical domains does EWU Innovators work in?",
    answer:
      "We operate across four core engineering tracks: Web & Cloud Systems, Mobile App Development, Cyber Security & CTF, and Robotics & Embedded Systems.",
  },
  {
    question: "Who are the members behind EWU Innovators?",
    answer:
      "Our collective brings together 50+ active student builders, researchers, designers, and track leads collaborating across multiple squads.",
  },
  {
    question:
      "What projects, competitions, and research initiatives does the community participate in?",
    answer:
      "Our squads ship full-stack campus platforms, AI/ML tools, IoT & robotics builds, and regularly compete in hackathons, ICPC-style programming contests, and Capture The Flag (CTF) cybersecurity events.",
  },
  {
    question:
      "How can students, organizations, and collaborators work with us?",
    answer:
      "For technical collaborations, event partnerships, or project inquiries, reach out through the contact section below and our team leads will get back to you.",
  },
];

export const STACK_TRACKS: StackTrackItem[] = [
  {
    id: "programming",
    label: "Programming & Software Development",
    tools: ["C++", "Python", "Java", "JavaScript", "Git & GitHub"],
  },
  {
    id: "web",
    label: "Web Development",
    tools: ["HTML5 & CSS3", "JavaScript", "TypeScript", "React.js", "Node.js"],
  },
  {
    id: "mobile",
    label: "Mobile App Development",
    tools: ["Flutter", "Dart", "Kotlin", "React Native", "Android Studio"],
  },
  {
    id: "cyber",
    label: "Cybersecurity",
    tools: ["Kali Linux", "Burp Suite", "Nmap", "Wireshark", "Ghidra"],
  },
  {
    id: "robotics",
    label: "Robotics & IoT",
    tools: ["Arduino", "ESP32", "ROS 2", "STM32", "Raspberry Pi"],
  },
];

export const FLOATING_CONTACT_LINKS: FloatingContactItem[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/8801700000000",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/ewuinnovators",
  },
  {
    id: "gmail",
    label: "Gmail",
    href: "mailto:contact@ewuinnovators.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ewu-innovators",
  },
];
