export const profile = {
  name: 'Chico Gong',
  role: 'AI Systems Engineer & Indie Builder',
  company: 'Tencent',
  location: 'Beijing, China',
  bio: 'Working on Voice AI, Knowledge Agents, and independent products — focused on making real-time voice interaction feel natural and building production knowledge systems that actually get work done.',
  github: 'chicogong',
  twitter: 'chicogong',
  email: 'ghr7719@gmail.com',
}

export const skills = [
  { name: 'Voice AI', category: 'Core' },
  { name: 'Turn Detection & VAD', category: 'Core' },
  { name: 'Streaming TTS', category: 'Core' },
  { name: 'WebRTC & Low Latency', category: 'Core' },
  { name: 'Knowledge Systems', category: 'AI' },
  { name: 'Hybrid Search & RAG', category: 'AI' },
  { name: 'GraphRAG', category: 'AI' },
  { name: 'Agent Orchestration', category: 'AI' },
  { name: 'Eval & Guardrails', category: 'AI' },
  { name: 'Local-First Tools', category: 'Backend' },
  { name: 'Multimodal Pipelines', category: 'Frontend' },
  { name: 'macOS / iOS Native', category: 'Frontend' },
]

export const projects = [
  {
    name: '《图解 Agent 系统》',
    desc: 'Open-source illustrated book & interactive state-machine labs dissecting 16+ production Agent frameworks with 40 editable Excalidraw diagrams and commit-pinned source guides.',
    url: 'https://books.aimake.cc',
    github: 'chicogong/agent-systems',
    tags: ['Open Source Book', 'Agent Systems', 'Interactive Labs'],
  },
  {
    name: 'Aimake Studio',
    desc: 'Local-first multimodal creation workspace turning structured Markdown into slide decks, visual cards, PDFs, and narrated videos.',
    url: 'https://github.com/chicogong/aimake-studio',
    github: 'chicogong/aimake-studio',
    tags: ['Local-First', 'Multimodal', 'Markdown'],
  },
  {
    name: 'Chico Notes',
    desc: 'Long-term engineering knowledge base covering AI Engineering, Knowledge Systems, Voice AI, and indie native product architecture (86+ guides).',
    url: 'https://blog.aimake.cc',
    github: null,
    tags: ['AI Engineering', 'Knowledge Systems', 'Voice AI'],
  },
  {
    name: 'LLM Wiki Canvas',
    desc: 'Local-first Markdown & Git knowledge workspace designed for coding agents, evidence review, and long-term personal knowledge vaults.',
    url: 'https://github.com/chicogong/llm-wiki-canvas',
    github: 'chicogong/llm-wiki-canvas',
    tags: ['Local-First', 'Knowledge Base', 'Git'],
  },
  {
    name: 'WebUtils',
    desc: 'Zero-dependency browser utility toolkit for everyday engineering and content workflows.',
    url: 'https://github.com/chicogong/html-tools',
    github: 'chicogong/html-tools',
    tags: ['Web Tools', 'Zero-Backend', 'Open Source'],
  },
]

export const links = [
  { name: 'Blog', url: 'https://blog.aimake.cc' },
  { name: 'Book', url: 'https://books.aimake.cc' },
  { name: 'GitHub', url: 'https://github.com/chicogong' },
  { name: 'X', url: 'https://x.com/chicogong' },
  { name: 'Email', url: 'mailto:ghr7719@gmail.com' },
]

export const articles = [
  {
    title: 'Voice Agent 500ms 延迟工程：从端点检测到首段语音',
    url: 'https://blog.aimake.cc/docs/voice-ai/voice-agent-500ms',
    date: '2026-11',
  },
  {
    title: 'Elasticsearch Hybrid Search 生产实战',
    url: 'https://blog.aimake.cc/docs/llm-wiki-rag/hybrid-retrieval',
    date: '2026-11',
  },
  {
    title: 'AI-native 工程全链路：门禁、契约与人机卡点',
    url: 'https://blog.aimake.cc/docs/ai-engineering/ai-native-pipeline-2026',
    date: '2026-12',
  },
  {
    title: '用代码写图解技术书与实验台',
    url: 'https://blog.aimake.cc/docs/local-first-ai/interactive-tech-book-pipeline',
    date: '2026-12',
  },
  {
    title: '一人做原生小产品的架构克制',
    url: 'https://blog.aimake.cc/docs/local-first-ai/indie-native-app-architecture',
    date: '2026-12',
  },
]

export const experience = [
  {
    company: 'Tencent',
    role: 'AI Systems & Full-Stack Engineer',
    period: '2026 - Present',
    description: 'Building production knowledge retrieval systems, AI-native engineering workflows, and multi-agent infrastructure.',
  },
  {
    company: 'Tencent',
    role: 'Voice AI & Full-Stack Engineer',
    period: '2024 - 2026',
    description: 'Built real-time voice AI and conversational applications across low-latency streaming pipelines, turn detection, and speech synthesis.',
  },
  {
    company: 'Tencent',
    role: 'Audio & Video Engineer',
    period: '2022 - 2024',
    description: 'Developed and optimized real-time communication (RTC) systems and low-latency audio/video streaming infrastructure.',
  },
  {
    company: 'University',
    role: 'B.Eng. in Communication Engineering',
    period: '2018 - 2022',
    description: 'Focused on communication systems and full-stack software engineering.',
  },
]
