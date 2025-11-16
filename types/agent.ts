export interface AgentUser {
  name: string;
  email: string;
}

export interface AgentTool {
  name: string;
  link: string;
  description: string;
  usageSteps: string[];
}

export interface AgentResponse {
  summary: string;
  youtube: {
    title: string;
    url: string;
    channel: string;
  };
  tools: AgentTool[];
  searchKeywords: string[];
}
