"use client";

import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import CodeEditor from './CodeEditor';

// Define the type for the problem prop to include ALL fields from the API
type TestCase = {
  input: string;
  output: string;
};

type ProblemDetails = {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  testCases: TestCase[]; // This was the missing field
  defaultCodePython: string;
  defaultCodeJava: string;
  defaultCodeC: string;
};

export default function ProblemDisplay({ problem }: { problem: ProblemDetails }) {
  return (
    <main className="flex-grow container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left Panel: Problem Description */}
      <div className="bg-gray-800 rounded-lg p-6 overflow-y-auto h-[calc(100vh-120px)]">
        <h1 className="text-2xl font-bold mb-4">{problem.title}</h1>
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown rehypePlugins={[rehypeRaw]}>{problem.description}</ReactMarkdown>
        </div>
      </div>

      {/* Right Panel: Code Editor */}
      <div className="h-[calc(100vh-120px)]">
        <CodeEditor problem={problem} />
      </div>
    </main>
  );
}