import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "关于博主",
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">关于我</h1>
      <div className="prose prose-gray max-w-none dark:prose-invert">
        <p>
          你好！我是 Alex，一名热爱技术的开发者。
        </p>
        <p>
          这个博客主要记录我在 AI、编程和技术领域的学习笔记和思考。我对大语言模型、AI
          Agent、全栈开发等方向尤为感兴趣。
        </p>
        <p>
          我相信技术的价值在于解决实际问题，希望通过这个博客分享一些有价值的内容，也记录自己的成长历程。
        </p>
        <h2>技术栈</h2>
        <ul>
          <li>前端：React、Next.js、TypeScript</li>
          <li>后端：Node.js、Python</li>
          <li>AI：LLM 应用开发、RAG、Prompt Engineering</li>
          <li>工具：VS Code、Claude Code、Git</li>
        </ul>
        <h2>联系方式</h2>
        <p>
          欢迎通过 GitHub 与我交流技术问题。
        </p>
      </div>
    </div>
  );
}
