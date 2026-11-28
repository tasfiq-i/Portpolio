import type { AiTool, Skill } from '../types';

export const SKILLS: Skill[] = [
  // Backend · .NET
  {
    id: 'csharp',
    name: 'C#',
    category: 'Backend · .NET',
    learningProgress: 100,
    status: 'Completed',
    relatedProjectIds: ['pharmacy-management-system', 'shebaconnect', 'jwt-crud-api'],
  },
  {
    id: 'aspnet-mvc-webapi',
    name: 'ASP.NET MVC 5 / Web API',
    category: 'Backend · .NET',
    learningProgress: 85,
    status: 'Applying in Projects',
    relatedProjectIds: ['pharmacy-management-system'],
  },
  {
    id: 'aspnet-core-webapi',
    name: 'ASP.NET Core Web API',
    category: 'Backend · .NET',
    learningProgress: 100,
    status: 'Completed',
    relatedProjectIds: ['shebaconnect', 'jwt-crud-api'],
  },
  {
    id: 'ef-core',
    name: 'Entity Framework Core',
    category: 'Backend · .NET',
    learningProgress: null,
    status: 'Practicing',
    relatedProjectIds: ['shebaconnect'],
  },

  // Backend · JavaScript
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend · JavaScript',
    learningProgress: 60,
    status: 'Practicing',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend · JavaScript',
    learningProgress: 60,
    status: 'Practicing',
  },

  // Desktop Development
  {
    id: 'windows-forms',
    name: 'Windows Forms',
    category: 'Desktop Development',
    learningProgress: 75,
    status: 'Proficient',
  },
  {
    id: 'wpf',
    name: 'WPF',
    category: 'Desktop Development',
    learningProgress: 70,
    status: 'Proficient',
  },

  // Frontend
  {
    id: 'react-typescript',
    name: 'React + TypeScript',
    category: 'Frontend',
    learningProgress: 80,
    status: 'Applying in Projects',
    relatedProjectIds: ['shebaconnect'],
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'Frontend',
    learningProgress: 80,
    status: 'Practicing',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    learningProgress: 100,
    status: 'Completed',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    learningProgress: 85,
    status: 'Applying in Projects',
  },

  // Database
  {
    id: 'sql-server',
    name: 'SQL Server',
    category: 'Database',
    learningProgress: 100,
    status: 'Completed',
    relatedProjectIds: ['pharmacy-management-system', 'shebaconnect'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    learningProgress: 60,
    status: 'Practicing',
  },

  // Development Tools
  {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'Development Tools',
    learningProgress: 55,
    status: 'Practicing',
  },
  {
    id: 'swagger',
    name: 'Swagger',
    category: 'Development Tools',
    learningProgress: 70,
    status: 'Practicing',
    relatedProjectIds: ['jwt-crud-api'],
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'Development Tools',
    learningProgress: 65,
    status: 'Practicing',
    relatedProjectIds: ['jwt-crud-api'],
  },
  {
    id: 'visual-studio',
    name: 'Visual Studio',
    category: 'Development Tools',
    learningProgress: 55,
    status: 'Practicing',
  },
  {
    id: 'vs-code',
    name: 'VS Code',
    category: 'Development Tools',
    learningProgress: 70,
    status: 'Applying in Projects',
  },

  // AI Engineering
  {
    id: 'ai-assisted-dev',
    name: 'AI-assisted Software Development',
    category: 'AI Engineering',
    learningProgress: 55,
    status: 'Applying in Projects',
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    category: 'AI Engineering',
    learningProgress: 45,
    status: 'Practicing',
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    category: 'AI Engineering',
    learningProgress: 25,
    status: 'Learning',
  },
  {
    id: 'agentic-ai-dev',
    name: 'Agentic AI Development',
    category: 'AI Engineering',
    learningProgress: 25,
    status: 'Learning',
  },
  {
    id: 'mcp',
    name: 'MCP',
    category: 'AI Engineering',
    learningProgress: 10,
    status: 'Just Started',
  },
];

export const SKILL_CATEGORIES = [
  'Backend · .NET',
  'Backend · JavaScript',
  'Desktop Development',
  'Frontend',
  'Database',
  'Development Tools',
  'AI Engineering',
] as const;

export const AI_TOOLS: AiTool[] = [
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'claude', name: 'Claude' },
  { id: 'google-antigravity', name: 'Google Antigravity' },
];
