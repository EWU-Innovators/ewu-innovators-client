import type {
  AchievementItem,
  DomainItem,
  FaqItem,
  FloatingContactItem,
  NavLinkItem,
  PostItem,
  ProjectItem,
  StackTrackItem,
  StatItem,
  TeamMemberItem,
  TerminalLine,
} from "@/types/home.types";

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#top", sectionId: "top" },
  { label: "Domains", href: "#domains", sectionId: "domains" },
  { label: "Projects", href: "#projects", sectionId: "projects" },
  { label: "Achievements", href: "#wins", sectionId: "wins" },
  { label: "Team", href: "#team", sectionId: "team" },
  { label: "Posts", href: "#posts", sectionId: "posts" },
  { label: "FAQ", href: "#faq", sectionId: "faq" },
];

export const HERO_PHRASES: string[] = ["We build.", "We compete.", "We win."];

export const MARQUEE_ITEMS: string[] = [
  "Web apps",
  "Mobile apps",
  "Cyber security",
  "Robotics",
];

export const MANIFESTO_TEXT =
  "We are students who treat every semester like a launch window. We ship real products, break our own systems before anyone else can, and send robots out to compete.";

export const STATS_ITEMS: StatItem[] = [
  { value: 50, label: "Active members" },
  { value: 30, label: "Projects shipped" },
  { value: 15, label: "Awards and finals" },
  { value: 4, label: "Tracks to learn in" },
];

export const DOMAIN_ITEMS: DomainItem[] = [
  {
    glyph: "</>",
    titleLines: ["Web", "applications"],
    description:
      "Fast, accessible platforms for campus clubs, events and real users.",
    tags: ["React", "Next.js", "Node", "PostgreSQL"],
  },
  {
    glyph: "app",
    titleLines: ["Mobile", "applications"],
    description:
      "Apps that work offline, feel native and solve everyday student problems.",
    tags: ["Flutter", "React Native", "Firebase"],
  },
  {
    glyph: "sudo",
    titleLines: ["Cyber", "security"],
    description:
      "CTFs, penetration testing and secure code review, practised in a safe lab.",
    tags: ["CTF", "Pen testing", "Network defense"],
  },
  {
    glyph: "bot",
    titleLines: ["Robotics"],
    description:
      "Line followers, rovers and embedded systems built from scratch and tested in competition.",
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

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    name: "Ayesha Rahman",
    role: "President",
    tag: "lead",
    angle: "135deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Tanvir Hasan",
    role: "Web track lead",
    tag: "web",
    angle: "45deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Nusrat Jahan",
    role: "Mobile track lead",
    tag: "app",
    angle: "90deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Rafiul Islam",
    role: "Security track lead",
    tag: "sec",
    angle: "0deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Sadia Karim",
    role: "Robotics track lead",
    tag: "bot",
    angle: "120deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Imran Hossain",
    role: "Design and media",
    tag: "design",
    angle: "60deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Mahmudul Haque",
    role: "Cloud and DevOps",
    tag: "ops",
    angle: "30deg",
    githubHref: "#team",
    linkedinHref: "#team",
  },
  {
    name: "Farhana Akter",
    role: "AI and research",
    tag: "ml",
    angle: "150deg",
    githubHref: "#team",
    linkedinHref: "#team",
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
    question: "Who can join EWU Innovators?",
    answer:
      "Any East West University student, from any department. You do not need prior experience, because we teach from the basics.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No. Each track has a starter path, and members pair up with mentors on real projects.",
  },
  {
    question: "Can I join more than one track?",
    answer:
      "Yes. Many members split their time between two tracks, for example web and security.",
  },
  {
    question: "How often does the team meet?",
    answer: "Weekly workshops, plus project sprints before contests.",
  },
  {
    question: "How do I get in touch?",
    answer:
      "Use the contact section below. Tell us your department and the track that interests you, and we will reply within a week.",
  },
];


export const STACK_TRACKS: StackTrackItem[] = [
  {
    id: "web",
    label: "Web",
    summary:
      "Full-stack campus platforms, dashboards and interactive 3D interfaces shipped by student squads.",
    tools: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Nest.js",
      "Express",
      "Prisma",
      "Mongoose",
      "Better Auth",
      "Firebase",
      "Zod",
      "PHP",
      "Laravel",
      "Three.js",
    ],
  },
  {
    id: "mobile",
    label: "Mobile App",
    summary:
      "Cross-platform and native Android apps crafted for campus workflows and student tools.",
    tools: ["Java", "React Native", "Kotlin", "Flutter"],
  },
  {
    id: "cyber",
    label: "Cybersecurity",
    summary:
      "Hands-on CTF challenges, binary analysis, packet inspection and defensive hardening in our lab.",
    tools: ["Kali Linux", "Burp Suite", "Ghidra", "Wireshark"],
  },
  {
    id: "robotics",
    label: "Robotics & IoT",
    summary:
      "Custom PCBs, autonomous bots, telemetry nodes and embedded firmware tested right on campus.",
    tools: ["ESP32", "ROS 2", "STM32", "C++"],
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
