export const socials = {
  tryhackme: "https://tryhackme.com/p/xxMonkeyxx",
  hackthebox:
    "https://profile.hackthebox.com/profile/019e6798-fa19-70c6-93e2-7787abe78bf8",
  linkedin: "https://www.linkedin.com/in/tushar-pradhan-7b74b4410/",
};
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  recipient: string;
  date: string;
  duration: string;
  image: string;
  url: string;
  featured?: boolean;
  courseTitle?: string;
  summary?: string;
  highlights?: string[];
  verificationUrl?: string;
}
export const certificates: Certificate[] = [
  {
    id: "cognitivedge-cmxehh6bt00463ln9e1xlx2b1",
    title: "Behavioural Intelligence",
    issuer: "CognitivEdge",
    recipient: "TUSHAR PRADHAN",
    date: "8 December 2026",
    duration: "12-day course · final exam passed",
    image: "/certificates/cognitivedge-behavioural-intelligence.webp",
    url: "https://cognitivedge.tech/certificate/cmxehh6bt00463ln9e1xlx2b1",
    featured: true,
    courseTitle: "The Psychology and Economics of Technology",
    summary:
      "A course on how apps, games, adverts, and scams shape human decisions, with a focus on recognising manipulative patterns and designing fairer alternatives.",
    highlights: ["12 real cases", "38 behavioural patterns", "Final exam passed"],
    verificationUrl: "https://cognitivedge.tech/certificate/cmxehh6bt00463ln9e1xlx2b1",
  },
  {
    id: "THM-CZZZLAHTOC",
    title: "Cyber Security 101",
    issuer: "TryHackMe",
    recipient: "TUSHAR PRADHAN",
    date: "14 May 2025",
    duration: "45 hours 53 minutes",
    image: "/certificates/cyber-security-101.webp",
    url: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-CZZZLAHTOC.pdf",
    featured: false,
  },
  {
    id: "THM-TDSVSDWF8U",
    title: "Pre Security",
    issuer: "TryHackMe",
    recipient: "UnKnown",
    date: "7 May 2025",
    duration: "7 hours 38 minutes",
    image: "/certificates/pre-security.webp",
    url: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-TDSVSDWF8U.pdf",
    featured: false,
  },
];
