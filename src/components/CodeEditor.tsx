"use client";

import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import toast, { Toaster } from 'react-hot-toast';

type ProblemForEditor = {
  id: string;
  defaultCodePython: string;
  defaultCodeJava: string;
  defaultCodeC: string;
}

interface CodeEditorProps {
  problem: ProblemForEditor;
}

export default function CodeEditor({ problem }: CodeEditorProps) {
  const [language, setLanguage] = useState<'python' | 'java' | 'c'>('python');
  const [code, setCode] = useState(problem.defaultCodePython);

  useEffect(() => {
    if (language === 'python') setCode(problem.defaultCodePython);
    else if (language === 'java') setCode(problem.defaultCodeJava);
    else if (language === 'c') setCode(problem.defaultCodeC);
  }, [language, problem]);

  const handleSubmit = async () => {
    const loadingToast = toast.loading('Running your code...');
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language, problemId: problem.id }),
      });

      const data = await res.json();
      
      // --- IMPROVED ERROR HANDLING ---
      if (!res.ok) {
        // Use the status message from our API's JSON response if available
        throw new Error(data.status || 'Failed to run code');
      }

      if (data.status === 'Accepted') {
        toast.success('Accepted!', { id: loadingToast, duration: 4000 });
      } else {
        const output = data.stdout ? atob(data.stdout) : "No output";
        const errorMsg = data.stderr ? atob(data.stderr) : "Check your code for errors.";
        const expected = data.expected_output ? data.expected_output : "N/A";
        
        toast.error(
          (t) => (
            <div className="flex flex-col text-left">
              <span className="font-bold">Result: {data.status}</span>
              {data.status === 'Wrong Answer' && 
                <>
                  <span className="text-sm mt-1">Expected: <code className="bg-gray-700 p-1 rounded">{expected}</code></span>
                  <span className="text-sm mt-1">Your code produced: <code className="bg-gray-700 p-1 rounded">{output}</code></span>
                </>
              }
              {data.status !== 'Wrong Answer' && <span className="text-sm mt-1"><pre className="whitespace-pre-wrap">{errorMsg}</pre></span>}
            </div>
          ), { id: loadingToast, duration: 10000 }
        );
      }
    } catch (error: any) {
      toast.error(`Error: ${error.message}`, { id: loadingToast });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Toaster position="top-center" />
      <div className="mb-2">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as 'python' | 'java' | 'c')}
          className="px-3 py-2 bg-gray-700 text-white rounded-md"
        >
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="c">C</option>
        </select>
      </div>
      <div className="flex-grow border border-gray-700 rounded-md overflow-hidden">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
          options={{ fontSize: 14, minimap: { enabled: false } }}
        />
      </div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
        >
          Submit
        </button>
      </div>
    </div>
  );
}