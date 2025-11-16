import { AgentResponse } from "@/types/agent";

interface TopicProfile {
  id: string;
  label: string;
  promptKeywords: string[];
  summary: (query: string) => string;
  youtube: {
    title: string;
    url: string;
    channel: string;
  };
  tools: {
    name: string;
    link: string;
    description: string;
    usageSteps: string[];
  }[];
  searchKeywords: string[];
}

const TOPIC_PROFILES: TopicProfile[] = [
  {
    id: "health",
    label: "Health & Wellness",
    promptKeywords: [
      "health",
      "fitness",
      "diet",
      "nutrition",
      "mental",
      "wellness",
      "exercise",
      "workout",
      "sleep",
      "lifestyle"
    ],
    summary: (query) =>
      `Focus on evidence-based insights and trackable habits. For “${query}”, combine credible medical sources with AI planning tools to stay consistent.`,
    youtube: {
      title: "AI-Powered Health Coaching",
      url: "https://www.youtube.com/watch?v=zb0dnj2Qhtc",
      channel: "Health Tech Insider"
    },
    tools: [
      {
        name: "Notion Health OS (Template + AI)",
        link: "https://www.notion.so/templates/notion-health-os",
        description:
          "Structured health dashboard with integrated AI assistants for habit tracking and meal planning.",
        usageSteps: [
          "Duplicate the template to your workspace.",
          "Connect the built-in AI and describe your health goal.",
          "Track biomarkers, workouts, and reflections each week."
        ]
      },
      {
        name: "Lumenate AI Coach",
        link: "https://www.lumenatehealth.com",
        description:
          "Conversational health coach that generates adaptive routines with references to peer-reviewed studies.",
        usageSteps: [
          "Create a profile with current lifestyle and constraints.",
          "Ask for a daily or weekly routine geared to your outcome.",
          "Review the sourced studies and log your progress for tailored adjustments."
        ]
      }
    ],
    searchKeywords: ["health ai assistant", "habit tracking ai", "wellness automation"]
  },
  {
    id: "finance",
    label: "Finance & Investing",
    promptKeywords: [
      "finance",
      "invest",
      "money",
      "stocks",
      "trading",
      "budget",
      "saving",
      "wealth",
      "crypto",
      "economy"
    ],
    summary: (query) =>
      `Build literacy before execution. For “${query}”, start with data-backed explainers, then stress-test decisions with AI scenario planning.`,
    youtube: {
      title: "AI Tools to Master Personal Finance",
      url: "https://www.youtube.com/watch?v=FhXH9TKtyfE",
      channel: "Practical AI"
    },
    tools: [
      {
        name: "Compound Planning Copilot",
        link: "https://withcompound.com/ai",
        description:
          "Personal finance copilot that models budgets, investments, and tax impact in natural language.",
        usageSteps: [
          "Connect your accounts or import statements manually.",
          "Ask questions like “How do I reach $50k savings in 18 months?”",
          "Iterate on scenarios and export the recommended plan."
        ]
      },
      {
        name: "FinChat Research",
        link: "https://finchat.io",
        description:
          "Conversational interface over company filings and macro data with citations for every answer.",
        usageSteps: [
          "Sign in with Google to unlock company coverage.",
          "Query fundamentals or compare tickers with prompts such as “Summarize NVDA Q1 results.”",
          "Follow citation links to validate claims before acting."
        ]
      }
    ],
    searchKeywords: ["ai budget planner", "investment research ai", "finance automation tools"]
  },
  {
    id: "development",
    label: "Software & Product Development",
    promptKeywords: [
      "code",
      "programming",
      "development",
      "software",
      "web",
      "app",
      "ai agent",
      "automation",
      "frontend",
      "backend"
    ],
    summary: (query) =>
      `Ship faster by pairing architectural clarity with AI accelerators. For “${query}”, outline the system, then delegate boilerplate and tests to trustworthy assistants.`,
    youtube: {
      title: "Build Full Apps with AI Agents",
      url: "https://www.youtube.com/watch?v=h6tZfYNbm0s",
      channel: "Fireship"
    },
    tools: [
      {
        name: "Bolt.new",
        link: "https://bolt.new",
        description:
          "Browser-native AI coding environment that scaffolds production-grade React, Next.js, and Remix apps.",
        usageSteps: [
          "Describe the product vision and required stack in plain language.",
          "Iterate on generated files, reviewing diffs before accepting.",
          "Export to GitHub or download the project once the baseline is ready."
        ]
      },
      {
        name: "Continue.dev",
        link: "https://continue.dev",
        description:
          "Open-source VS Code autopilot that connects to local or hosted models for inline coding assistance.",
        usageSteps: [
          "Install the extension and choose a model provider (OpenAI, Anthropic, local).",
          "Highlight code or type instructions to refactor, explain, or generate tests.",
          "Use the diff view to apply changes safely into your repository."
        ]
      }
    ],
    searchKeywords: ["ai coding assistant", "ship faster with agents", "autonomous dev tools"]
  },
  {
    id: "creative",
    label: "Creative & Design",
    promptKeywords: [
      "design",
      "brand",
      "visual",
      "art",
      "video",
      "content",
      "marketing",
      "story",
      "copy",
      "graphics"
    ],
    summary: (query) =>
      `Blend human taste with AI draft speed. For “${query}”, ideate with multimodal generators, then refine in collaborative design suites.`,
    youtube: {
      title: "Create Content with Generative AI",
      url: "https://www.youtube.com/watch?v=uXlTfx9xcM0",
      channel: "Future Tools"
    },
    tools: [
      {
        name: "Gamma AI",
        link: "https://gamma.app",
        description:
          "Generates presentation decks, landing pages, and documents from a simple brief with editable layouts.",
        usageSteps: [
          "Start a new canvas and paste your creative brief.",
          "Regenerate layout or tone until it aligns with the brand.",
          "Export to PDF or share an interactive link for feedback."
        ]
      },
      {
        name: "Runway Gen-2",
        link: "https://runwayml.com",
        description:
          "Text and image to video generation suite with timeline editor and advanced motion controls.",
        usageSteps: [
          "Upload reference frames or describe the desired scene in text.",
          "Adjust camera motion, style, and length, then generate a draft.",
          "Refine with inpainting, color grading, and voiceover tools inside Runway."
        ]
      }
    ],
    searchKeywords: ["ai design workflow", "generative storytelling tools", "creative automation"]
  }
];

const DEFAULT_PROFILE: TopicProfile = {
  id: "general",
  label: "AI Acceleration",
  promptKeywords: [],
  summary: (query) =>
    `Ground your learning in practical experiments. For “${query}”, explore trusted explainers, then try a tool hands-on the same day.`,
  youtube: {
    title: "AI Tools You Should Know",
    url: "https://www.youtube.com/watch?v=2k3UsL35B-Y",
    channel: "All About AI"
  },
  tools: [
    {
      name: "Perplexity Pages",
      link: "https://www.perplexity.ai",
      description:
        "Curated AI research reports with instant citations and multimodal answers to any topic.",
      usageSteps: [
        "Open a new thread and enter your topic in natural language.",
        "Request a concise overview with follow-up prompts like “Give me 3 actionable experiments”.",
        "Share or export the generated page to keep learning async."
      ]
    },
    {
      name: "Zapier AI Actions",
      link: "https://zapier.com/ai",
      description:
        "Lets you prototype automations and AI workflows without code using natural language instructions.",
      usageSteps: [
        "Create a new AI Action and describe the workflow you want.",
        "Connect the required apps (Google Sheets, Slack, Notion, etc.).",
        "Test and iterate until the automation handles the task end-to-end."
      ]
    }
  ],
  searchKeywords: ["ai tools 2024", "best ai automation", "learn ai quickly"]
};

export function generateAgentResponse(query: string): AgentResponse {
  const cleanedQuery = query.trim();
  const topic =
    TOPIC_PROFILES.find((profile) =>
      profile.promptKeywords.some((keyword) =>
        cleanedQuery.toLowerCase().includes(keyword)
      )
    ) ?? DEFAULT_PROFILE;

  return {
    summary: topic.summary(cleanedQuery),
    youtube: topic.youtube,
    tools: topic.tools,
    searchKeywords: topic.searchKeywords
  };
}
