export const profile = {
  name: "Tushar Pradhan",
  handle: "tuashar0506",
  title: "Cybersecurity Student",
  tagline: "Learning how systems break so I can help make them safer.",
  email: "hello@tusharpradhan.com.np",
  github: "https://github.com/tuashar0506",
  linkedin: "https://www.linkedin.com/in/tushar-pradhan-7b74b4410/",
  location: "Kathmandu, Nepal",
  status: "Open to part-time IT roles and internships",
};

export const about = [
  "I’m a third-year BSc Ethical Hacking and Cybersecurity student at Softwarica College of IT & E-Commerce. I’m building practical skills through coursework, hands-on labs, and networking projects.",
  "My current interests include digital forensics, network security, Linux, and penetration-testing fundamentals. I enjoy learning how systems work, documenting what I find, and applying security ideas in controlled environments.",
  "I’m looking for a part-time IT opportunity or internship in Kathmandu where I can support a team, keep learning, and gain real-world experience.",
];

export interface SkillGroup {
  label: string;
  icon: string;
  level: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Operating Systems",
    icon: "code",
    level: "INTERMEDIATE",
    items: ["Kali Linux", "Ubuntu", "Windows", "Linux command line"],
  },
  {
    label: "Networking",
    icon: "network",
    level: "BEGINNER",
    items: ["TCP/IP", "OSI model", "VLANs", "Routing & switching", "OSPF", "EIGRP", "ACLs"],
  },
  {
    label: "Cybersecurity",
    icon: "target",
    level: "BEGINNER",
    items: ["Penetration-testing fundamentals", "Vulnerability analysis", "Threat modeling", "Access control"],
  },
  {
    label: "Digital Forensics",
    icon: "shield",
    level: "BEGINNER",
    items: ["Memory and USB forensics", "Email and network evidence", "Windows Event Log analysis"],
  },
  {
    label: "Tools & Labs",
    icon: "wrench",
    level: "INTERMEDIATE",
    items: ["Wireshark", "NetworkMiner", "Nmap", "GNS3", "Cisco Packet Tracer", "VirtualBox", "TryHackMe"],
  },
  {
    label: "Programming & Data",
    icon: "database",
    level: "BEGINNER",
    items: ["Python", "C", "SQL", "Bash", "PowerShell fundamentals", "MySQL", "Git & GitHub"],
  },
];

export const tools = [
  "Wireshark", "NetworkMiner", "Nmap", "Kali Linux", "GNS3", "Cisco Packet Tracer", "VirtualBox", "TryHackMe", "Python", "C", "SQL", "GitHub",
];

export interface Project {
  name: string;
  repo?: string;
  description: string;
  tech: string[];
  category: string;
  number: string;
  context?: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    name: "Network Infrastructure Lab",
    description: "Configured VLANs, routing, segmentation, and redundancy in a multi-layer GNS3 and Packet Tracer lab.",
    tech: ["GNS3", "Cisco Packet Tracer", "VLAN", "Routing"],
    category: "network",
    number: "01",
    context: "ACADEMIC NETWORK PROJECT",
    highlights: [
      "Designed a multi-layer topology with GNS3 and Cisco Packet Tracer.",
      "Practised VLAN segmentation, routing, and network redundancy.",
    ],
  },
  {
    name: "Digital Forensics Coursework",
    description: "Guided evidence exercises across memory, USB, email, and network data, with traffic review in Wireshark and NetworkMiner.",
    tech: ["Memory Analysis", "USB Evidence", "Wireshark", "NetworkMiner"],
    category: "defense",
    number: "02",
    context: "COURSEWORK & LABS",
    highlights: [
      "Reviewed memory, USB, email, and network evidence in guided labs.",
      "Used Wireshark and NetworkMiner for network traffic analysis.",
    ],
  },
  {
    name: "Cybersecurity Lab Practice",
    description: "Controlled lab practice with Linux security tools, Nmap, password and hash analysis, and introductory CVE research.",
    tech: ["Kali Linux", "Nmap", "Hash Analysis", "TryHackMe"],
    category: "security",
    number: "03",
    context: "GUIDED LAB PRACTICE",
    highlights: [
      "Practised Nmap and Linux security tools in controlled environments.",
      "Worked through password and hash analysis and CVE research.",
    ],
  },
  {
    name: "Lifelink",
    repo: "https://github.com/tuashar0506/Web_coursework",
    description: "A healthcare and emergency services platform for Nepal, covering appointments, emergency requests, medicine information, and user/admin workflows.",
    tech: ["React", "Express", "Node.js", "MySQL", "JWT"],
    category: "development",
    number: "04",
    highlights: [
      "Includes role-based user/admin access and JWT session handling.",
      "README documents appointment, emergency request, medicine, and pharmacy flows.",
    ],
  },
  {
    name: "IDS_Guard",
    repo: "https://github.com/tuashar0506/IDS_Guard",
    description: "A Python client/server intrusion-detection project with failed-login monitoring, temporary IP blocks, and protected event logs.",
    tech: ["Python", "Network Security", "IDS"],
    category: "defense",
    number: "05",
    highlights: [
      "Tracks failed logins and temporarily blocks an IP after repeated attempts.",
      "Stores event records in SQLite and protects log messages with Fernet encryption.",
      "Includes a TLS client/server flow and an admin interface.",
    ],
  },
  {
    name: "PortScanX",
    repo: "https://github.com/tuashar0506/PortScanX",
    description: "A Python command-line scanner for TCP ports and best-effort UDP checks, with concurrent scans and JSON/CSV exports.",
    tech: ["Python", "Networking", "Sockets"],
    category: "security",
    number: "06",
    highlights: [
      "Runs concurrent TCP scans and best-effort UDP checks.",
      "Reports port state, likely service name, and response time; exports CSV or JSON.",
    ],
  },
];

export const education = [
  {
    school: "Softwarica College of IT & E-Commerce",
    program: "BSc (Hons) Ethical Hacking and Cybersecurity",
    period: "Year Three · In progress",
    note: "Relevant study includes penetration testing, web security, applied forensics, networking, operating systems, security management, cryptography, and reverse engineering.",
  },
];

export const fallbackGithub = {
  publicRepos: 0,
  languages: [] as { name: string; share: number; color: string }[],
};
