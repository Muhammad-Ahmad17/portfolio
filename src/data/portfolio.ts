import { academic } from "./academic";
import { freelance } from "./freelance";
import { person } from "./person";

/**
 * Web résumé copy. Every fact is already in this repo
 * (src/data, or the two résumé TeX files in public/cv).
 *
 * Empty sections and owner notes stay in source. The live page hides them
 * while this flag is false.
 */
export const showPlaceholders = false;

export type PortfolioLink = { label: string; href: string };

export type ResumeProject = {
  title: string;
  context: string;
  points: readonly string[];
  tags: readonly string[];
  links: readonly PortfolioLink[];
};

/** Checked 2026-12-06: these recorded live URLs respond 404, so they are not linked. */
export const offlineLiveUrls = [
  "https://cicd.aahmad.tech/",
  "http://user-processing-system-ahmad.s3-website-us-east-1.amazonaws.com/",
] as const;

const offline = new Set<string>(offlineLiveUrls);

function publishedLinks(links: readonly PortfolioLink[]): PortfolioLink[] {
  return links.filter((link) => !offline.has(link.href));
}

const [smartRoom, cancer, cicd, shop, serverless] = academic.projects;

export const portfolio = {
  name: person.name,
  email: person.email,
  phone: person.phone,
  phoneHref: person.phoneHref,
  location: person.location,
  title: "Computer engineering student",
  focus: "Backend and DevOps",
  seeking: "Seeking a software engineering intern or trainee role",
  // Objective from public/cv/Muhammad_Ahmad_Resume.pdf
  summary:
    "Computer Engineering student at COMSATS University (7th Semester, CGPA 3.54/4.0) seeking a Software Engineering Intern or Trainee role. Strong foundation in SDLC, programming logic, and problem-solving, with practical project experience in REST APIs, databases, cloud deployment, and containerized workflows.",
  resumePdf: person.resume,
  contacts: [
    { label: person.email, href: `mailto:${person.email}` },
    { label: person.phone, href: person.phoneHref },
    { label: "GitHub", href: person.social.github },
    { label: "LinkedIn", href: person.social.linkedin },
    { label: "LeetCode", href: person.social.leetcode },
  ] satisfies readonly PortfolioLink[],
  experience: {
    title: freelance.experience.title,
    company: freelance.experience.company,
    companyUrl: freelance.experience.companyUrl,
    place: freelance.experience.place,
    period: freelance.experience.period,
    log: { label: "Daily progress log", href: freelance.experience.log },
    // Bullets from public/cv/Muhammad_Ahmad_Resume.pdf
    points: [
      "Built REST APIs with JavaScript, Node.js, Express.js, and MongoDB (Mongoose), adding JWT auth, bcrypt, and Joi validation.",
      "Practiced Docker, Redis caching, cron jobs, and AWS fundamentals (EC2, S3, IAM, Lambda, API Gateway, DynamoDB).",
      "Maintained structured daily engineering notes in a public GitHub repository for mentor code review.",
    ],
  },
  projects: [
    {
      title: "Full-stack CRUD app with automated CI/CD and Docker",
      context: cicd.domain,
      points: [
        "Built a DevOps-first app: every git push builds a Docker image, pushes it to a registry, and deploys to Oracle Cloud over SSH with no manual steps.",
        "Served the app behind Nginx on a custom domain, using the same Docker setup locally and in production.",
      ],
      tags: cicd.tags,
      links: publishedLinks(cicd.links),
    },
    {
      title: "Multi-buyer and vendor e-commerce platform",
      context: shop.domain,
      points: [
        "Built a full-stack e-commerce app with multi-role support (Buyer, Vendor) using 3-tier architecture.",
        "Implemented authentication, order management, and REST APIs with Node.js and Express.js.",
      ],
      tags: shop.tags,
      links: publishedLinks(shop.links),
    },
    {
      title: freelance.project.title,
      context: freelance.project.kind,
      points: freelance.project.points,
      tags: freelance.project.tags,
      links: freelance.project.links,
    },
    {
      title: "Serverless user processing system",
      context: serverless.domain,
      points: [
        "Developed a React frontend with a serverless backend using AWS Lambda triggered by API Gateway.",
        "Integrated DynamoDB for data storage and hosted on S3 as a static website.",
      ],
      tags: serverless.tags,
      links: publishedLinks(serverless.links),
    },
    {
      title: "Cancer-cell imaging pipeline",
      context: cancer.domain,
      points: [
        "Developed a distributed event-driven microservices application for detection and analysis of cancer cells in medical images.",
        "Built the complete end-to-end pipeline including image upload, preprocessing, deep learning inference, and result processing, fully containerized with Docker.",
        "Integrated Ollama LLM on cloud and built an AI chatbot for interactive medical image analysis and query support.",
      ],
      tags: cancer.tags,
      links: publishedLinks(cancer.links),
    },
    {
      title: "IntelliSafe — Real-time site safety system",
      context: "Final year project, in progress",
      points: [
        "A real-time workplace monitor: an edge camera detects workers, missing helmet or vest, and hazards (fire, smoke, spill), then streams those events over MQTT into Redis for live alerts and a dashboard.",
      ],
      tags: ["Edge vision", "MQTT", "Redis Streams", "Docker Compose", "Python"],
      links: [{ label: "Source", href: "https://github.com/Muhammad-Ahmad17/fyp" }],
    },
    {
      title: smartRoom.title,
      context: smartRoom.domain,
      points: [
        "RFID entry, motion from an IR sensor and an accelerometer, temperature from an LM35, lights, a fan, an LCD, and a buzzer.",
        "Written in C against the HAL, with the sensors fused in real time on I2C, SPI, ADC, and DMA.",
      ],
      tags: smartRoom.tags,
      links: publishedLinks(smartRoom.links),
    },
    {
      title: "Sakura Corporation network design",
      context: "Coursework · network design",
      points: [
        "Designed a multi-site network in Cisco Packet Tracer: headquarters and two branches, with VLANs, trunks, and point-to-point WAN links.",
        "Wrote Cisco IOS configs for routers and switches: subnetting, OSPF area 0, and a default route toward the ISP.",
      ],
      tags: ["Cisco Packet Tracer", "OSPF", "VLANs", "subnetting"],
      links: [{ label: "Source", href: "https://github.com/Muhammad-Ahmad17/sakura-corporation-network-design" }],
    },
  ] satisfies ResumeProject[],
  education: academic.education,
  skills: [
    { label: "Languages", items: ["C", "C++", "JavaScript", "Python", "SQL", "VHDL"] },
    { label: "Frontend", items: ["React"] },
    {
      label: "Backend",
      items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "SQL Server", "MongoDB (practicing)", "Redis", "Kafka"],
    },
    {
      label: "Cloud and delivery",
      items: [
        "Linux",
        "Git",
        "Docker",
        "Docker Compose",
        "GitHub Actions",
        "Nginx",
        "AWS",
        "Oracle Cloud",
        "MQTT",
        "Redis Streams",
      ],
    },
    {
      label: "Hardware",
      items: ["STM32", "ESP32", "Jetson Nano", "FPGA (VHDL)", "Embedded systems", "I2C, SPI, ADC, DMA"],
    },
    { label: "Networking", items: ["VLANs", "OSPF", "Subnetting", "Cisco IOS (Packet Tracer)"] },
    { label: "Learning", items: ["Terraform", "Kubernetes (fundamentals)"] },
    { label: "Tools", items: ["VS Code", "Cursor", "GitHub Copilot", "LaTeX"] },
  ],
} as const;
