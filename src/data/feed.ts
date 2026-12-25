import type { ArtKind } from "./academic";

export type FeedSlide = { title: string; text: string };

export type FeedMedia =
  | { kind: "video"; src: string; type: string; caption: string }
  | { kind: "slides"; art: ArtKind; slides: readonly FeedSlide[] };

export type FeedLink = { label: string; href: string };

export type FeedPost = {
  /** Used as the anchor id, so a post can be linked as /feed#slug. */
  slug: string;
  date: string;
  /** First paragraph is the hook and is always visible. The rest sit behind "see more". */
  paragraphs: readonly string[];
  tags: readonly string[];
  media: FeedMedia;
  links: readonly FeedLink[];
};

/**
 * Newest first. Write these the way you would say them to another engineer:
 * what it does, why it exists, how it works, what it cost you.
 */
export const feed: readonly FeedPost[] = [
  {
    slug: "cancer-cell-imaging-pipeline",
    date: "2026-05-14",
    paragraphs: [
      "I built an event-driven pipeline that takes a medical image from upload to a TensorFlow prediction, and then lets you ask a local LLM about the result.",
      "Why: I wanted one project where the interesting part is how the stages talk to each other, not any single model. An upload should not block while preprocessing and inference run.",
      "How it works: the API accepts the image and publishes an event to Kafka. A worker preprocesses it with OpenCV, another runs the TensorFlow model, and results land in PostgreSQL. Redis holds job state so the UI can poll without hitting the database. An Ollama chatbot answers questions about a finished result.",
      "Everything is containerized with Docker and runs on Oracle Cloud. Swipe through the stages below, or watch the demo.",
    ],
    tags: ["Kafka", "Redis", "TensorFlow", "OpenCV", "PostgreSQL", "Ollama", "Docker", "OracleCloud"],
    media: {
      kind: "slides",
      art: "pipeline",
      slides: [
        { title: "1 · Upload", text: "The API stores the image and publishes an event. It returns immediately with a job id." },
        { title: "2 · Preprocess", text: "A worker consumes the event and cleans up the image with OpenCV: resize, normalize, filter." },
        { title: "3 · Inference", text: "A second worker loads the TensorFlow model, classifies the image, and writes the result to PostgreSQL." },
        { title: "4 · Ask", text: "Job state lives in Redis for fast polling. An Ollama chatbot answers questions about the finished result." },
      ],
    },
    links: [
      { label: "Source", href: "https://github.com/Muhammad-Ahmad17/cancer_cells" },
      { label: "Demo video", href: "/projects/cancer-cells.webm" },
    ],
  },
  {
    slug: "crud-app-with-automated-deploy",
    date: "2026-05-01",
    paragraphs: [
      "A plain CRUD app, except that the deploy is the project: every git push builds a Docker image and ships it to Oracle Cloud with no manual step.",
      "Why: manual deploys fail in boring ways. A forgotten env var, a different Node version, a server that drifted from your laptop. I wanted one repeatable path from commit to production.",
      "How it works: on push, GitHub Actions builds the image, pushes it to a registry, then connects to the server and rolls out the new version. Nginx sits in front as a reverse proxy, Node and Express serve the API, PostgreSQL holds the data, and React is the UI.",
      "I wrote up the full walkthrough in the notes. The recording below shows a push turning into a live deploy.",
    ],
    tags: ["GitHubActions", "Docker", "OracleCloud", "Nginx", "Node", "PostgreSQL", "React"],
    media: {
      kind: "video",
      src: "/projects/cicd-oracle-githubaction.mp4",
      type: "video/mp4",
      caption: "A push to main, built and deployed by GitHub Actions.",
    },
    links: [
      { label: "Live", href: "https://cicd.aahmad.tech/" },
      { label: "Source", href: "https://github.com/Muhammad-Ahmad17/root" },
      { label: "Read the note", href: "/notes/full-stack-cicd-docker-oracle-github-actions" },
    ],
  },
];
