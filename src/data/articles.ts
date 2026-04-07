export interface Article {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "2024-llm-review",
    title: "2024年大语言模型发展回顾",
    date: "2024-12-20",
    tags: ["AI", "LLM", "年度回顾"],
    summary:
      "回顾 2024 年大语言模型领域的重大突破，从 GPT-4 Turbo 到 Claude 3、Gemini Ultra，探讨多模态能力、推理能力和开源模型的进展。",
    content: `
<p>2024 年是大语言模型（LLM）飞速发展的一年。从年初 Google 发布 Gemini Ultra，到 Anthropic 推出 Claude 3 系列，再到 Meta 开源 Llama 3，整个行业经历了前所未有的技术跃迁。</p>

<h2>多模态能力的全面突破</h2>
<p>2024 年最显著的趋势之一是多模态能力的普及。GPT-4 Vision 在年初已经展示了强大的图像理解能力，而到了年中，几乎所有主流模型都具备了图文混合处理的能力。Claude 3 的视觉理解在文档分析和图表解读方面表现尤为出色，Gemini 则在视频理解领域取得了重要进展。</p>

<h2>推理能力的质变</h2>
<p>OpenAI 的 o1 模型标志着 LLM 推理能力的重大突破。通过"思维链"（Chain of Thought）的深度优化，模型在数学、编程和逻辑推理任务上的表现大幅提升。这不仅仅是参数规模的增长，更是训练方法论的革新。</p>
<p>Claude 3.5 Sonnet 的发布则展示了另一条路径——在保持较小模型规模的同时，通过精细的训练策略达到甚至超越更大模型的性能。这对降低 AI 的部署成本具有重要意义。</p>

<h2>开源模型的崛起</h2>
<p>Meta 的 Llama 3 系列在开源社区引发了巨大反响。70B 参数的 Llama 3 在多项基准测试中接近甚至超越了早期的 GPT-4，这极大地推动了 AI 技术的民主化。Mistral、Qwen 等开源模型也在各自的领域取得了令人瞩目的成绩。</p>

<h2>展望 2025</h2>
<p>随着 AI Agent 框架的成熟、多模态能力的进一步增强，以及端侧部署技术的突破，2025 年的 LLM 领域将迎来更加精彩的发展。模型将不再仅仅是"对话工具"，而是真正能够自主完成复杂任务的智能助手。</p>
`,
  },
  {
    slug: "what-is-ai-agent",
    title: "AI Agent 是什么？从概念到实践",
    date: "2024-11-15",
    tags: ["AI", "Agent", "自动化"],
    summary:
      "深入解析 AI Agent 的核心概念、架构设计和实际应用场景，从 ReAct 框架到 AutoGPT，探索智能体的无限可能。",
    content: `
<p>如果说 2023 年是"大模型元年"，那么 2024 年无疑是"AI Agent 元年"。AI Agent（智能体）的概念从学术论文走向了实际产品，正在深刻地改变我们与 AI 交互的方式。</p>

<h2>什么是 AI Agent？</h2>
<p>简单来说，AI Agent 是一个能够<strong>自主感知环境、制定计划并采取行动</strong>来完成特定目标的 AI 系统。与传统的"问答式" AI 不同，Agent 具有以下核心特征：</p>
<ul>
<li><strong>自主性</strong>：能够独立决策，不需要每一步都由人类指导</li>
<li><strong>工具使用</strong>：可以调用外部工具（搜索引擎、代码执行器、API 等）</li>
<li><strong>记忆能力</strong>：能够记住之前的交互和中间结果</li>
<li><strong>规划能力</strong>：可以将复杂任务分解为多个子步骤</li>
</ul>

<h2>核心架构：ReAct 框架</h2>
<p>目前最流行的 Agent 架构是 ReAct（Reasoning + Acting）框架，它将推理和行动紧密结合：</p>
<ol>
<li><strong>思考（Thought）</strong>：模型分析当前状态，决定下一步行动</li>
<li><strong>行动（Action）</strong>：调用工具或执行操作</li>
<li><strong>观察（Observation）</strong>：获取行动结果</li>
<li><strong>循环</strong>：基于观察结果继续思考和行动，直到任务完成</li>
</ol>

<h2>实际应用场景</h2>
<p><strong>代码开发 Agent：</strong>以 Cursor、Claude Code 为代表的 AI 编程工具，能够理解需求、编写代码、运行测试、修复 bug，形成完整的开发循环。</p>
<p><strong>数据分析 Agent：</strong>用户只需描述分析目标，Agent 就能自动加载数据、选择分析方法、生成可视化图表和报告。</p>
<p><strong>客服 Agent：</strong>不同于传统的关键词匹配机器人，AI Agent 能理解上下文、查询知识库、处理复杂的多轮对话场景。</p>

<h2>挑战与未来</h2>
<p>尽管 AI Agent 前景广阔，但仍面临可靠性、安全性和成本等挑战。模型的"幻觉"问题在 Agent 场景下会被放大，因为错误的判断可能导致连锁的错误操作。如何构建可靠的 Agent 系统，是当前研究的重点方向。</p>
`,
  },
  {
    slug: "prompt-engineering-guide",
    title: "Prompt Engineering 实战指南",
    date: "2024-10-08",
    tags: ["AI", "Prompt", "教程"],
    summary:
      "系统总结提示词工程的核心技巧，包括角色设定、Few-shot、思维链等方法，附带大量实战案例。",
    content: `
<p>提示词工程（Prompt Engineering）是与大语言模型高效交互的关键技能。一个精心设计的 Prompt 可以显著提升模型输出的质量和准确性。本文将系统总结最实用的 Prompt 技巧。</p>

<h2>基础原则</h2>
<p>好的 Prompt 遵循几个基本原则：</p>
<ul>
<li><strong>清晰具体</strong>：避免模糊的指令，明确说明你想要什么</li>
<li><strong>提供上下文</strong>：给模型足够的背景信息</li>
<li><strong>指定格式</strong>：明确输出的格式要求（JSON、Markdown、列表等）</li>
<li><strong>设定角色</strong>：告诉模型它应该扮演什么角色</li>
</ul>

<h2>核心技巧</h2>

<h3>1. 角色设定（Role Prompting）</h3>
<p>通过设定角色，可以让模型从特定视角回答问题。例如："你是一位有 10 年经验的 Python 后端工程师，请帮我审查以下代码"。模型会基于这个角色提供更专业、更有针对性的回答。</p>

<h3>2. Few-shot 示例</h3>
<p>提供几个输入-输出的示例，让模型理解你期望的格式和风格。这在分类、格式转换、翻译等任务中特别有效。</p>

<h3>3. 思维链（Chain of Thought）</h3>
<p>通过添加"让我们一步步思考"或提供推理过程的示例，可以显著提升模型在复杂推理任务上的表现。这种方法在数学题、逻辑推理和多步骤问题中效果尤为明显。</p>

<h3>4. 分步骤指令</h3>
<p>将复杂任务拆分为明确的步骤。例如：</p>
<ol>
<li>首先分析用户的需求</li>
<li>然后列出可能的解决方案</li>
<li>评估每个方案的优缺点</li>
<li>给出最终推荐</li>
</ol>

<h2>高级技巧</h2>
<p><strong>自我一致性（Self-Consistency）：</strong>让模型多次回答同一问题，然后取最一致的答案。适用于需要高准确性的场景。</p>
<p><strong>元提示（Meta Prompting）：</strong>让模型帮你优化 Prompt。例如："请帮我改进以下提示词，使其更加清晰和有效"。</p>
<p><strong>约束条件：</strong>明确告诉模型什么不该做。"请勿编造数据"、"如果不确定请明确说明"等约束可以显著降低幻觉率。</p>

<h2>实践建议</h2>
<p>Prompt Engineering 是一项需要不断练习的技能。建议建立自己的 Prompt 模板库，记录哪些 Prompt 效果好、哪些需要改进。随着模型能力的增强，某些复杂技巧可能变得不再必要，但清晰表达意图的基本原则始终适用。</p>
`,
  },
  {
    slug: "rag-explained",
    title: "RAG 技术详解：让 AI 更懂你的数据",
    date: "2024-09-12",
    tags: ["AI", "RAG", "向量数据库"],
    summary:
      "全面解析检索增强生成（RAG）技术的原理、架构和最佳实践，帮助你构建基于私有数据的 AI 应用。",
    content: `
<p>检索增强生成（Retrieval-Augmented Generation，RAG）是当前最热门的 AI 应用架构之一。它通过将外部知识检索与大语言模型生成能力相结合，解决了 LLM 知识过时和幻觉问题，让 AI 能够基于你的私有数据提供准确的回答。</p>

<h2>为什么需要 RAG？</h2>
<p>大语言模型虽然强大，但存在两个关键限制：</p>
<ul>
<li><strong>知识截止</strong>：模型的知识止于训练数据的截止日期</li>
<li><strong>幻觉问题</strong>：模型可能会自信地给出错误信息</li>
</ul>
<p>RAG 通过在生成回答前先检索相关文档，为模型提供准确的上下文信息，从而大幅提��回答质量。</p>

<h2>RAG 的核心架构</h2>
<p>一个标准的 RAG 系统包含三个核心阶段：</p>

<h3>1. 索引阶段（Indexing）</h3>
<p>将文档切分为合适大小的文本块（Chunks），通过 Embedding 模型将文本转化为向量，存储到向量数据库中。常用的向量数据库包括 Pinecone、Weaviate、Milvus 和 Chroma 等。</p>

<h3>2. 检索阶段（Retrieval）</h3>
<p>当用户提出问题时，将问题同样转化为向量，然后在向量数据库中进行相似度搜索，找出最相关的文档片段。</p>

<h3>3. 生成阶段（Generation）</h3>
<p>将检索到的相关文档作为上下文，连同用户的问题一起发送给 LLM，生成基于实际数据的准确回答。</p>

<h2>优化策略</h2>

<h3>文档切分策略</h3>
<p>切分粒度是影响 RAG 效果的关键因素。切分过大会引入噪音，过小则丢失上下文。推荐策略：</p>
<ul>
<li>使用 512-1024 token 的块大小</li>
<li>保留 10-20% 的重叠区域</li>
<li>按语义边界（段落、标题）切分</li>
</ul>

<h3>混合检索</h3>
<p>将向量检索（语义匹配）与关键词检索（BM25）相结合，可以同时捕获语义相似性和精确匹配，显著提升检索效果。</p>

<h3>重排序（Reranking）</h3>
<p>使用专门的重排序模型（如 Cohere Rerank、BGE Reranker）对初始检索结果进行二次排序，进一步提高相关性。</p>

<h2>实践建议</h2>
<p>构建 RAG 系统时，建议从简单架构开始，逐步优化。先确保基础的"切分 → 检索 → 生成"流程跑通，再根据实际效果添加重排序、查询改写等高级优化。同时，建立完善的评估体系是持续改进 RAG 系统的关键。</p>
`,
  },
  {
    slug: "ai-coding-tools-comparison",
    title: "AI 编程助手横评：Copilot vs Cursor vs Claude Code",
    date: "2024-08-25",
    tags: ["AI", "编程工具", "效率"],
    summary:
      "深度对比三款主流 AI 编程助手的功能特点、使用体验和适用场景，帮助你选择最适合的工具。",
    content: `
<p>AI 编程助手已经成为现代开发者的标配工具。本文将从功能、体验和适用场景三个维度，深度对比当前最热门的三款 AI 编程工具：GitHub Copilot、Cursor 和 Claude Code。</p>

<h2>GitHub Copilot：行业先驱</h2>
<p>作为最早的 AI 编程助手之一，Copilot 凭借与 VS Code 的深度集成和 GitHub 生态的加持，拥有最大的用户基数。</p>
<p><strong>核心优势：</strong></p>
<ul>
<li>与 VS Code / JetBrains 无缝集成</li>
<li>实时代码补全体验流畅</li>
<li>Copilot Chat 支持代码解释和重构</li>
<li>GitHub 生态集成（PR 描述生成、代码审���等）</li>
</ul>
<p><strong>不足：</strong>对复杂项目的上下文理解有限，生成大段代码时质量不够稳定。</p>

<h2>Cursor：IDE 级别的 AI 体验</h2>
<p>Cursor 是一款从零设计的 AI-first IDE，基于 VS Code 内核构建，将 AI 能力深度融入编辑器的每个角落。</p>
<p><strong>核心优势：</strong></p>
<ul>
<li>Composer 功能：跨文件编辑和代码生成</li>
<li>强大的代码库索引，理解项目全局上下文</li>
<li>支持 @ 引用文件、文档和代码符号</li>
<li>内联编辑（Cmd+K）体验出色</li>
</ul>
<p><strong>不足：</strong>作为独立 IDE 需要迁移成本，部分高级功能需要 Pro 订阅。</p>

<h2>Claude Code：终端中的 AI 工程师</h2>
<p>Claude Code 是 Anthropic 推出的 CLI 工具，直接在终端中运行，能够读写文件、执行命令，像一个真正的"AI 程序员"一样工作。</p>
<p><strong>核心优势：</strong></p>
<ul>
<li>深度理解整个代码库的能力</li>
<li>可以执行终端命令、运行测试</li>
<li>支持复杂的多文件修改和重构</li>
<li>不依赖特定 IDE，适用于任何开发环境</li>
<li>对话式交互，适合处理复杂的工程任务</li>
</ul>
<p><strong>不足：</strong>纯终端界面缺少可视化，需要一定的 CLI 使用习惯。</p>

<h2>如何选择？</h2>
<p>选择工具取决于你的工作方式和需求：</p>
<ul>
<li><strong>日常编码补全</strong>：Copilot 是最成熟的选择，补全体验丝滑</li>
<li><strong>全方位 AI IDE 体验</strong>：Cursor 提供了最完整的 AI 编辑体验</li>
<li><strong>复杂工程任务</strong>：Claude Code 在理解大型代码库和执行多步骤任务方面表现最强</li>
</ul>
<p>实际上，许多开发者会同时使用多个工具。例如，日常编码使用 Copilot 或 Cursor 进行补全，遇到复杂的架构决策或大规模重构时切换到 Claude Code。找到适合自己工作流的组合，才是最优解。</p>
`,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getAllArticles(): Article[] {
  return [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
