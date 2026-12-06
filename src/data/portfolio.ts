import { academic } from "./academic";
import { freelance } from "./freelance";
import { person } from "./person";

/**
 * Public page copy. Every fact is already in this repo
 * (src/data, or public/cv/Muhammad_Ahmad_Resume_DevOps.tex).
 * Nothing here is inferred from the job search.
 */

export type PortfolioLink = { label: string; href: string };

export type PortfolioProject = {
  title: string;
  context: string;
  summary: string;
  tags: readonly string[];
  links: readonly PortfolioLink[];
};

const [smartRoom, cancer, cicd, shop, serverless] = academic.projects;

/** Checked 2026-12-06: these recorded live URLs respond 404, so they are not shown as working demos. */
export const offlineLiveUrls = [
  "https://cicd.aahmad.tech/",
  "http://user-processing-system-ahmad.s3-website-us-east-1.amazonaws.com/",
] as const;

const offline = new Set<string>(offlineLiveUrls);

function publishedLinks(links: readonly PortfolioLink[]): PortfolioLink[] {
  return links.filter((link) => !offline.has(link.href));
}

export const portfolio = {
  name: person.name,
  location: person.location,
  email: person.email,
  phone: person.phone,
  phoneHref: person.phoneHref,
  roleLine: "Seeking a junior software engineering role",
  bio: "I am in the seventh semester of a Bachelor of Computer Engineering at COMSATS University Islamabad, Lahore Campus (2023–2027, CGPA 3.54 / 4.0). The work so far is backends, REST APIs, cloud deploys, and a client storefront, plus embedded systems from the degree. In July and August 2025 I interned as a backend engineer at Innovative Saudia.",
  contacts: [
    { label: person.email, href: `mailto:${person.email}` },
    { label: person.phone, href: person.phoneHref },
    { label: "GitHub", href: person.social.github },
    { label: "LinkedIn", href: person.social.linkedin },
    { label: "LeetCode", href: person.social.leetcode },
    { label: "Resume", href: person.resume },
    { label: "DevOps resume", href: "/cv/Muhammad_Ahmad_Resume_DevOps.pdf" },
  ] satisfies readonly PortfolioLink[],
  education: academic.education,
  experience: {
    title: freelance.experience.title,
    company: freelance.experience.company,
    companyUrl: freelance.experience.companyUrl,
    place: freelance.experience.place,
    period: freelance.experience.period,
    log: freelance.experience.log,
    // Bullets from public/cv/Muhammad_Ahmad_Resume_DevOps.tex
    points: [
      "Learned backend and DevOps fundamentals: Linux, Docker, Git workflows, and cloud basics.",
      "Provisioned a first AWS EC2 instance and worked hands-on with S3.",
      "Built a serverless user API: API Gateway invokes a Lambda function that reads records from DynamoDB.",
      "Documented daily progress and learnings in a public GitHub log.",
    ],
  },
  projects: [
    {
      title: cicd.title,
      context: cicd.domain,
      summary: cicd.summary,
      tags: cicd.tags,
      links: publishedLinks(cicd.links),
    },
    {
      title: shop.title,
      context: shop.domain,
      summary: shop.summary,
      tags: shop.tags,
      links: publishedLinks(shop.links),
    },
    {
      title: freelance.project.title,
      context: freelance.project.kind,
      summary: freelance.project.summary,
      tags: freelance.project.tags,
      links: freelance.project.links,
    },
    {
      title: serverless.title,
      context: serverless.domain,
      summary: serverless.summary,
      tags: serverless.tags,
      links: publishedLinks(serverless.links),
    },
    {
      title: cancer.title,
      context: cancer.domain,
      summary: cancer.summary,
      tags: cancer.tags,
      links: publishedLinks(cancer.links),
    },
    {
      title: "IntelliSafe — Real-Time Site Safety System",
      context: "Final year project, in progress",
      summary:
        "A real-time workplace monitor: an edge camera detects workers, missing helmet or vest, and hazards (fire, smoke, spill), then streams those events over MQTT into Redis for live alerts and a dashboard.",
      tags: ["Edge vision", "MQTT", "Redis Streams", "Docker Compose", "Python"],
      links: [{ label: "Source", href: "https://github.com/Muhammad-Ahmad17/fyp" }],
    },
    {
      title: smartRoom.title,
      context: smartRoom.domain,
      summary: smartRoom.summary,
      tags: smartRoom.tags,
      links: publishedLinks(smartRoom.links),
    },
    {
      title: "Sakura Corporation Network Design",
      context: "Coursework · network design",
      summary:
        "Designed a multi-site network in Cisco Packet Tracer: headquarters and two branches, with VLANs, trunks, and point-to-point WAN links. Wrote Cisco IOS configs for routers and switches: subnetting, OSPF area 0, and a default route toward the ISP.",
      tags: ["Cisco Packet Tracer", "OSPF", "VLANs", "subnetting"],
      links: [{ label: "Source", href: "https://github.com/Muhammad-Ahmad17/sakura-corporation-network-design" }],
    },
  ] satisfies PortfolioProject[],
  skills: [
    { label: "Languages", text: "C, C++, JavaScript, Python, SQL, VHDL" },
    { label: "Frontend", text: "React" },
    {
      label: "Backend",
      text: "Node.js, Express, REST APIs, PostgreSQL, SQL Server, MongoDB (practicing), Redis, Kafka, Nginx",
    },
    {
      label: "Cloud and delivery",
      text: "Linux (Bash, SSH, permissions, systemd, logs), Git, Docker, Docker Compose, GitHub Actions, AWS (EC2, Lambda, S3, DynamoDB, API Gateway), Oracle Cloud",
    },
    {
      label: "Hardware",
      text: "STM32, ESP32, Jetson Nano, FPGA (VHDL), embedded systems, I2C, SPI, ADC, DMA",
    },
    { label: "Networking", text: "VLANs, OSPF, subnetting, Cisco IOS (Packet Tracer)" },
    { label: "Learning", text: "Terraform, Kubernetes (fundamentals)" },
    { label: "Tools", text: "VS Code, Cursor, GitHub Copilot, LaTeX" },
  ],
} as const;
