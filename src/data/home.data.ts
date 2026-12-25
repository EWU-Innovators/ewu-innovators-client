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

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    title: "CampusConnect",
    description: "One place for club events, notices and volunteer sign-ups.",
    tags: ["Web", "Next.js"],
    x: "25%",
    y: "30%",
  },
  {
    title: "SafeRoute",
    description: "A mobile app that suggests safer walking routes after dark.",
    tags: ["Mobile", "Flutter"],
    x: "70%",
    y: "60%",
  },
  {
    title: "PhishGuard",
    description:
      "A browser tool that flags suspicious university-themed emails and links.",
    tags: ["Security", "Python"],
    x: "40%",
    y: "75%",
  },
  {
    title: "Atlas Rover",
    description:
      "An autonomous rover built for obstacle courses and robotics contests.",
    tags: ["Robotics", "ROS"],
    x: "80%",
    y: "25%",
  },
];

export const ACHIEVEMENT_ITEMS: AchievementItem[] = [
  {
    year: "2026",
    title: "National robotics contest, finalist",
    description:
      "Atlas Rover reached the final round against teams from 20 universities.",
    track: "Robotics",
    image: "/images/hero/robotics.jpg",
    imageAlt: "EWU Innovators robotics rover prototype in the lab",
  },
  {
    year: "2025",
    title: "Inter-university CTF, top five",
    description:
      "Our security squad solved web and cryptography challenges under a 24-hour clock.",
    track: "Security",
    image: "/images/hero/cyber-security.jpg",
    imageAlt: "Cyber security terminal and network defense setup",
  },
  {
    year: "2024",
    title: "Hackathon, best mobile app",
    description: "SafeRoute was built and demoed in a single weekend.",
    track: "Mobile",
    image: "/images/hero/mobile-app.jpg",
    imageAlt: "Mobile app interface prototype built during hackathon",
  },
  {
    year: "2024",
    title: "Campus platform, national showcase",
    description:
      "CampusConnect launched across student clubs with live event scheduling and sign-ups.",
    track: "Web",
    image: "/images/hero/web-systems.jpg",
    imageAlt: "CampusConnect web engineering build and deployment",
  },
  {
    year: "2023",
    title: "Team founded",
    description:
      "A handful of students, one lab bench and a shared goal to ship.",
    track: "Origin",
    image: "/images/hero/robotics.jpg",
    imageAlt: "Founding engineering workspace and hardware bench",
  },
];

export const POST_ITEMS: PostItem[] = [
  {
    glyph: "</>",
    category: "Web",
    date: "Nov 2026",
    author: "Tanvir Hasan",
    title: "Inside our 12-week web bootcamp",
    excerpt:
      "What we taught, what broke in production, and how first-year members went from basic HTML layouts to shipping full-stack Next.js and PostgreSQL apps.",
    href: "#posts",
  },
  {
    glyph: "sudo",
    category: "Security",
    date: "Oct 2026",
    author: "Rafiul Islam",
    title: "What we learned running our first CTF",
    excerpt:
      "Designing vulnerable sandboxes, keeping challenge servers isolated under load, and writing post-mortem writeups that actually teach defensive thinking.",
    href: "#posts",
  },
  {
    glyph: "bot",
    category: "Robotics",
    date: "Sep 2026",
    author: "Sadia Karim",
    title: "Building a line-following robot from scratch",
    excerpt:
      "Calibration headaches with IR arrays, tuning motor PWM curves on uneven tracks, and the PID loop adjustments that shaved four seconds off our lap time.",
    href: "#posts",
  },
  {
    glyph: "app",
    category: "Mobile",
    date: "Aug 2026",
    author: "Nusrat Jahan",
    title: "Shipping our first Flutter app",
    excerpt:
      "From rough whiteboard flows and offline campus map caching to beta testing with fifty students across East West University before release day.",
    href: "#posts",
  },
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
