import { LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import React from "react";
import foodBoxPreview from "../../public/projects/foodbox.png";
import pawsPreview from "../../public/projects/paws.png";
import votingPreview from "../../public/projects/voting.jpg";

import {
  HomeIcon,
  UserIcon,
  Code2Icon,
  FolderGit2Icon,
  TrophyIcon,
  MailIcon,
  FileTextIcon,
  SunMoonIcon,
} from "lucide-react";

import { Icons } from "@/components/icons";

export interface NavItem {
  href: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  label: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  navbar: boolean;
}

export interface ContactData {
  email: string;
  tel: string;
  social: Record<string, SocialLink>;
}

export interface EducationEntry {
  school: string;
  href: string;
  degree: string;
  field: string;
  logoUrl: string;
  start: string;
  end: string;
  score?: string;
}

export interface WorkEntry {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectLink {
  type: "Website" | "Source";
  href: string;
  icon: React.ReactNode;
}

export interface ProjectEntry {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  image: StaticImageData | "";
  video?: string;
}

export interface AchievementEntry {
  title: string;
  dates: string;
  location: string;
  description: string;
  icon?: string;
  links?: Array<{ title: string; href: string }>;
}

export interface ResumeData {
  name: string;
  initials: string;
  url: string;
  location: string;
  description: string;
  summary: string;
  avatarUrl: string;
  navbar: NavItem[];
  contact: ContactData;
  education: EducationEntry[];
  work: WorkEntry[];
  skills: SkillCategory[];
  projects: ProjectEntry[];
  achievements: AchievementEntry[];
}

export const DATA: ResumeData = {
  name: "Shobhit Singh",
  initials: "SS",
  url: "https://shobhit-portfolio.vercel.app",
  location: "Patna, Bihar, India",
  description: "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast",
  summary: "I am currently pursuing a Master of Computer Applications (MCA) in Data Science and Informatics at the National Institute of Technology, Patna. I have a background in Computer Science and a strong interest in software development, data analysis and artificial intelligence.\n\nI enjoy learning new technologies and building practical projects that solve real-world problems. My goal is to create useful, reliable and accessible digital solutions while continuously improving my technical and problem-solving skills.",
  avatarUrl: "/me.png",
  navbar: [
    { href: "/#hero", icon: HomeIcon, label: "Home" },
    { href: "/#about", icon: UserIcon, label: "About" },
    { href: "/#skills", icon: Code2Icon, label: "Skills" },
    { href: "/#projects", icon: FolderGit2Icon, label: "Projects" },
    { href: "/#achievements", icon: TrophyIcon, label: "Achievements" },
    { href: "/#contact", icon: MailIcon, label: "Contact" },
    { href: "/resume.pdf", icon: FileTextIcon, label: "Resume" },
    { href: "https://github.com/Shobhit978", icon: Icons.github, label: "GitHub" },
    { href: "https://linkedin.com/in/shobhit-singh-26b8b9296/", icon: Icons.linkedin, label: "LinkedIn" },
    { href: "mailto:shobhits.mca25@nitp.ac.in", icon: MailIcon, label: "Email" },
    { href: "#", icon: SunMoonIcon, label: "Toggle Theme" },
  ],
  contact: {
    email: "shobhits.mca25@nitp.ac.in",
    tel: "+91-9289098196",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Shobhit978",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/shobhit-singh-26b8b9296/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:shobhits.mca25@nitp.ac.in",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  education: [
    {
      school: "National Institute of Technology, Patna",
      href: "https://www.nitp.ac.in",
      degree: "Master of Computer Applications (MCA)",
      field: "Data Science and Informatics",
      logoUrl: "",
      start: "2025",
      end: "2028",
      score: undefined,
    },
    {
      school: "Chaudhary Charan Singh University",
      href: "https://www.ccsuniversity.ac.in",
      degree: "Bachelor of Science (B.Sc.)",
      field: "Computer Science",
      logoUrl: "",
      start: "2021",
      end: "2024",
      score: "61.1%",
    },
    {
      school: "Kendriya Vidyalaya Greater Noida",
      href: "https://kvgreaternoida.ac.in",
      degree: "Senior Secondary (Class XII)",
      field: "Science",
      logoUrl: "",
      start: "2019",
      end: "2021",
      score: "71%",
    },
    {
      school: "Kendriya Vidyalaya Greater Noida",
      href: "https://kvgreaternoida.ac.in",
      degree: "Secondary (Class X)",
      field: "",
      logoUrl: "",
      start: "2017",
      end: "2019",
      score: "70%",
    },
  ],
  work: [],
  skills: [
    {
      category: "Programming Languages",
      items: ["Java (OOP)", "C", "JavaScript", "Python"],
    },
    {
      category: "Web Development",
      items: ["HTML", "CSS", "React.js", "Bootstrap", "Flask", "Servlets", "JDBC"],
    },
    {
      category: "Machine Learning",
      items: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "Random Forest"],
    },
    {
      category: "Databases",
      items: ["MySQL", "MongoDB", "SQLite", "Oracle SQL"],
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "VS Code", "Eclipse", "Postman", "Jupyter Notebook"],
    },
    {
      category: "AI Assistants",
      items: ["Claude Code", "ChatGPT", "Cursor AI"],
    },
  ],
  projects: [
    {
      title: "PAWS – Project Analytics & Warning System",
      href: "",
      dates: "2024 – Present",
      active: true,
      description:
        "Built using 2,000+ real project records from MoSPI (Ministry of Statistics and Programme Implementation, Government of India), PAWS flags public infrastructure projects at risk of going over budget or schedule. An ML model comparing actual spending vs. work completed achieves a reported 91% accuracy on delay prediction. The dashboard surfaces extra costs and estimated delays in months, helping teams prioritize where to act first.",
      technologies: ["Python", "Flask", "React", "scikit-learn", "Bootstrap", "MUI X Charts"],
      links: [],
      image: pawsPreview,
      video: undefined,
    },
    {
      title: "Food Box – Online Food Ordering System",
      href: "",
      dates: "2024",
      active: true,
      description:
        "A web-based food ordering application where users can browse a live menu and place orders online. Features Java-based user authentication and session management, a responsive HTML/CSS/JavaScript front end, and a MySQL database that tracks users, orders and menu items. Designed to simplify online food ordering for small restaurants.",
      technologies: ["Java", "JavaScript", "HTML", "CSS", "MySQL"],
      links: [],
      image: foodBoxPreview,
      video: undefined,
    },
    {
      title: "Online Voting System (In Progress)",
      href: "",
      dates: "2025 – Present",
      active: false,
      description:
        "A digital voting platform built with Java Servlets to handle backend logic and vote validation. Uses JDBC for secure database connectivity to Oracle SQL, with SQL transactions ensuring data consistency. Aims to reduce manual voting overhead and improve accessibility for organized elections.",
      technologies: ["Java", "JDBC", "Oracle SQL", "HTML", "CSS"],
      links: [],
      image: votingPreview,
      video: undefined,
    },
  ],
  achievements: [
    {
      title: "Gold Medal – National Level Handball Championship",
      dates: "National Level",
      location: "India",
      description:
        "Secured a Gold Medal at the National Level Handball Championship, representing the team at the highest level of competition.",
      icon: "🥇",
    },
    {
      title: "Senior State-Level Handball Championship",
      dates: "Twice",
      location: "Uttar Pradesh, India",
      description:
        "Participated twice in the Senior State-Level Handball Championship, competing against top state-level teams.",
      icon: "🏆",
    },
    {
      title: "Team Captain – Handball Team",
      dates: "2018",
      location: "National Level",
      description:
        "Served as Team Captain for the Handball Team at the national level in 2018, demonstrating leadership and teamwork skills.",
      icon: "🤝",
    },
    {
      title: "Oracle Certified Foundations Associate (Java)",
      dates: "October 2023",
      location: "Oracle University",
      description:
        "Earned the Oracle Certified Foundations Associate certification in Java from Oracle University, validating core Java programming skills.",
      icon: "☕",
    },
  ],
};
