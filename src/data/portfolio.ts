// 留空的公开链接会显示未发布状态。请只填写可公开的地址。
export const profile = {
  name: 'CrazyConv',
  role: 'AI 应用全栈开发者',
  target: 'AI 应用开发工程师',
  availability: 'OPEN TO WORK',
  intro: '关注 RAG、Agent 与现代 Web 应用开发，致力于将大模型能力落地为可用、可靠的软件产品。',
  github: '',
  email: '',
  about: [
    '我的专业是计算机科学与技术，求职方向是 AI 应用开发工程师。我喜欢从使用者遇到的具体问题出发，把前端交互、后端接口和大模型调用串成完整的产品。',
    '数学建模训练让我习惯先界定问题，再验证方案。做知识问答时，我关心用户能否找到答案的出处，也关心系统在检索不到资料时能否清楚说明原因。',
  ],
  awards: ['全国大学生数学建模竞赛 · 国家二等奖', '数维杯数学建模竞赛 · 二等奖'],
}

export const skills = [
  { title: '前端开发', tools: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { title: '后端开发', tools: ['Node.js', 'Fastify', 'Python', 'FastAPI'] },
  { title: 'AI 应用', tools: ['RAG', 'LangChain', 'FAISS', 'Function Calling', 'DeepSeek API'] },
  { title: '工程与部署', tools: ['Docker', 'Docker Compose', 'Caddy', 'SQLite', 'Git'] },
]

export interface Project {
  slug: string
  aliases?: string[]
  name: string
  category: string
  summary: string
  tools: string[]
  art: string
  alt: string
  color: string
  live: string
  repo: string
  problem: string
  features: string[]
  architecture: [string, string][]
  role: string
  challenge: string
  solution: string
  takeaway: string
}

export const projects: Project[] = [
  {
    slug: 'doc_manage',
    aliases: ['docshelf'],
    name: '书简小窝',
    category: '全栈文档管理系统',
    summary: '轻量级文档管理系统，支持用户登录、文档上传、查询与管理。',
    tools: ['React', 'TypeScript', 'Node.js', 'Fastify', 'SQLite', 'JWT'],
    art: '/art/folder.png',
    alt: '装有多页文档的蓝色像素文件夹',
    color: '#cbe6ff',
    live: import.meta.env?.VITE_DOCS_URL || '',
    repo: '',
    problem: '文档散落在不同目录，查找和更新都要依赖文件名。书简小窝将文件和可查询的文档信息关联起来，让每位用户在自己的列表中管理资料。',
    features: ['通过账号登录，按用户隔离文档。', '上传文件并记录名称等信息，按名称查询文档。', '从列表下载或删除文件，显示操作结果。'],
    architecture: [['React + TypeScript', '管理表单、文档列表和请求状态'], ['Node.js + Fastify', '校验 JWT 和请求参数，处理文件读写'], ['SQLite + 文件存储', '记录归属和存储路径，文件单独保存']],
    role: '负责从文档列表与上传交互，到后端接口、用户鉴权和数据表设计的全栈开发。',
    challenge: '用户登录后，如何确保下载和删除操作只能作用于自己的文档？只在页面上过滤列表，无法保证接口也遵守相同的规则。',
    solution: '由 Fastify 统一验证 JWT，从已验证的身份中取得用户 ID。读取或修改记录时同时限定用户 ID 和文档 ID，匹配后才根据数据库里的路径操作文件。',
    takeaway: '把文档的归属规则放进数据访问逻辑后，列表、下载和删除可以共用同一套权限约束。设计 API 时也需要同时考虑前端如何呈现失败状态。',
  },
  {
    slug: 'knowledge-dango',
    name: '知宝团子',
    category: '企业知识库 RAG 问答系统',
    summary: '面向企业员工的知识问答系统，支持 PDF、Word 解析、向量检索和来源引用。',
    tools: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'DeepSeek', '百炼 Embedding'],
    art: '/art/dango.png',
    alt: '带有对话气泡的团子机器人',
    color: '#e2d8ff',
    live: import.meta.env?.VITE_RAG_URL || '',
    repo: '',
    problem: '规章制度和办事流程分散在 PDF 与 Word 文件中。员工往往知道自己要办什么事，却不知道该搜哪份文件，也需要核对答案对应的原文。',
    features: ['解析 PDF 和 Word，保留文档名与片段位置。', '用自然语言提问，通过语义相似度召回相关段落。', '根据检索内容组织答案，并附可核对的来源。'],
    architecture: [['Python + LangChain', '提取正文，分段并关联来源信息'], ['百炼 Embedding + FAISS', '生成向量，检索与问题相近的片段'], ['FastAPI + DeepSeek', '结合检索上下文返回答案与引用']],
    role: '负责文档处理、向量索引、检索与生成流程，以及问答接口的设计与实现。',
    challenge: '一条制度可能跨越两个段落。直接按长度切分容易分开适用条件与结论，导致回答遗漏例外情况，也很难回查原文。',
    solution: '优先按段落边界切分，过长的段落使用有重叠的文本块。每块保留文档名和位置，检索后为片段编号，让回答引用编号，由后端将编号映射回原文。',
    takeaway: '排查问答质量时，可以先检查检索片段里有没有完整证据，再检查生成环节有没有正确引用。这样能区分切分问题与提示词问题。',
  },
  {
    slug: 'meeting_assistant',
    name: '纸间向导',
    category: '技术文档检索 Agent',
    summary: '支持知识库检索、文件读取和多工具调用的技术文档 Agent。',
    tools: ['Python', 'FastAPI', 'Function Calling', 'Agent', 'React', 'SQLite'],
    art: '/art/pilot.png',
    alt: '围绕技术手册飞行的像素纸飞机',
    color: '#ffe4bf',
    live: import.meta.env?.VITE_AGENT_URL || '',
    repo: '',
    problem: '排查技术问题时，开发者常常需要先找到相关手册，再翻到具体章节核实参数。纸间向导把检索和原文读取放到同一次对话里。',
    features: ['根据问题检索知识库，定位相关技术文档。', '按需读取文件内容，核实参数和使用条件。', '通过 Function Calling 组合多个工具，将结果带回对话。'],
    architecture: [['React', '提交技术问题，呈现对话结果'], ['FastAPI + Agent', '组织上下文，决定下一步工具调用'], ['检索与文件工具', '读取知识库和原文，用 SQLite 记录会话']],
    role: '负责对话界面、Agent 调度逻辑、工具接口与会话数据管理。',
    challenge: '当检索结果不足时，模型可能重复发出同一个查询，或在没有定位文件的情况下尝试读取正文。',
    solution: '为检索和读取工具分别定义参数结构。检索结果提供可读取的文件标识，读取前校验标识。记录每轮调用及结果，在重复请求或达到轮次上限时停止，并说明还缺哪些信息。',
    takeaway: '工具的返回结构决定了模型下一步能做什么。把成功、空结果和错误区分开，才能为多步任务定义清晰的停止条件。',
  },
]
