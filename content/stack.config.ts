// ============================================================
// STACK CONFIG — tech stack and uses page (fill before Week 4)
// Replace all PLACEHOLDER values with your real stack
// ============================================================

export type Proficiency = "expert" | "proficient" | "learning";

export interface StackItem {
  name: string;
  proficiency: Proficiency;
}

export interface StackCategory {
  id: string;
  label: string;
  items: StackItem[];
}

export const stackConfig = {
  categories: [
    {
      id: "languages",
      label: "Languages",
      items: [
        { name: "Python", proficiency: "expert" as Proficiency },
        { name: "Dart", proficiency: "proficient" as Proficiency },
        { name: "TypeScript", proficiency: "learning" as Proficiency },
        { name: "SQL", proficiency: "proficient" as Proficiency },
        // PLACEHOLDER — add more languages you use
      ],
    },
    {
      id: "frameworks",
      label: "Frameworks",
      items: [
        { name: "FastAPI", proficiency: "proficient" as Proficiency },
        { name: "Flutter", proficiency: "proficient" as Proficiency },
        { name: "Next.js", proficiency: "learning" as Proficiency },
        // PLACEHOLDER — add Django/Flask/others if applicable
      ],
    },
    {
      id: "cloud-infra",
      label: "Cloud & Infra",
      items: [
        { name: "PLACEHOLDER_CLOUD_PROVIDER", proficiency: "proficient" as Proficiency }, // AWS / GCP / Azure?
        { name: "Docker", proficiency: "proficient" as Proficiency },
        { name: "PLACEHOLDER_CI_CD", proficiency: "proficient" as Proficiency }, // GitHub Actions / Jenkins?
        // PLACEHOLDER — add more infra tools
      ],
    },
    {
      id: "databases",
      label: "Databases",
      items: [
        { name: "PLACEHOLDER_PRIMARY_DB", proficiency: "expert" as Proficiency }, // PostgreSQL / MySQL?
        { name: "PLACEHOLDER_SECONDARY_DB", proficiency: "proficient" as Proficiency }, // Redis / MongoDB?
        // PLACEHOLDER — add your databases
      ],
    },
    {
      id: "ai-ml",
      label: "AI & ML",
      items: [
        { name: "OpenAI API", proficiency: "proficient" as Proficiency },
        { name: "PLACEHOLDER_ML_TOOL", proficiency: "learning" as Proficiency }, // LangChain / LlamaIndex?
        // PLACEHOLDER — add AI tools you use
      ],
    },
    {
      id: "tools",
      label: "Tools",
      items: [
        { name: "Git", proficiency: "expert" as Proficiency },
        { name: "VS Code", proficiency: "expert" as Proficiency },
        { name: "Postman", proficiency: "proficient" as Proficiency },
        // PLACEHOLDER — add more tools
      ],
    },
  ] as StackCategory[],

  // Uses section — editor, hardware, productivity setup
  uses: {
    editor: {
      label: "Editor",
      value: "VS Code",
      note: "PLACEHOLDER — favourite extensions or config notes",
    },
    hardware: {
      label: "Machine",
      value: "PLACEHOLDER — e.g. Windows 11, 16GB RAM, Intel i7",
    },
    terminal: {
      label: "Terminal",
      value: "PLACEHOLDER — PowerShell / Windows Terminal / WSL?",
    },
    font: {
      label: "Font",
      value: "JetBrains Mono",
    },
    theme: {
      label: "Theme",
      value: "PLACEHOLDER — your editor colour theme",
    },
  },
} as const;