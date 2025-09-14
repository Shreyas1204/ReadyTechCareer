"use client";

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

interface TestCase {
  input: string;
  output: string;
}

export default function AddProblemForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [testCases, setTestCases] = useState<TestCase[]>([{ input: '', output: '' }]);
  
  // State for the new fields
  const [defaultCodePython, setDefaultCodePython] = useState('');
  const [harnessPython, setHarnessPython] = useState('');
  const [defaultCodeJava, setDefaultCodeJava] = useState('');
  const [harnessJava, setHarnessJava] = useState('');
  const [defaultCodeC, setDefaultCodeC] = useState('');
  const [harnessC, setHarnessC] = useState('');

  const handleTestCaseChange = (index: number, field: keyof TestCase, value: string) => {
    const updatedTestCases = [...testCases];
    updatedTestCases[index][field] = value;
    setTestCases(updatedTestCases);
  };

  const addTestCase = () => {
    setTestCases([...testCases, { input: '', output: '' }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading('Creating problem...');

    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          difficulty,
          testCases,
          defaultCodePython,
          harnessPython,
          defaultCodeJava,
          harnessJava,
          defaultCodeC,
          harnessC,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to create problem');
      }

      toast.success('Problem created successfully!', { id: loadingToast });
      // Optionally clear the form
      setTitle('');
      setDescription('');
      // ... clear other fields
      
    } catch (error) {
      toast.error('Something went wrong.', { id: loadingToast });
      console.error(error);
    }
  };

  return (
    <>
      <Toaster position="top-center" />
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        {/* General Info */}
        <div>
          <label htmlFor="title" className="block mb-2">Title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 bg-gray-800 rounded-md" />
        </div>
        <div>
          <label htmlFor="description" className="block mb-2">Description (Markdown)</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows={8} className="w-full px-3 py-2 bg-gray-800 rounded-md" />
        </div>
        <div>
          <label htmlFor="difficulty" className="block mb-2">Difficulty</label>
          <select id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full px-3 py-2 bg-gray-800 rounded-md">
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
        
        {/* Test Cases */}
        <div>
          <label className="block mb-2">Test Cases</label>
          {testCases.map((tc, index) => (
            <div key={index} className="flex gap-4 mb-2 p-2 border border-gray-700 rounded-md">
              <input type="text" placeholder={`Input ${index + 1}`} value={tc.input} onChange={(e) => handleTestCaseChange(index, 'input', e.target.value)} className="w-1/2 px-3 py-2 bg-gray-700 rounded-md font-mono" />
              <input type="text" placeholder={`Output ${index + 1}`} value={tc.output} onChange={(e) => handleTestCaseChange(index, 'output', e.target.value)} required className="w-1/2 px-3 py-2 bg-gray-700 rounded-md font-mono" />
            </div>
          ))}
          <button type="button" onClick={addTestCase} className="mt-2 text-sm text-blue-400 hover:text-blue-300">+ Add Test Case</button>
        </div>

        <hr className="border-gray-600 my-4" />

        {/* Language Specific Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Python</h3>
            <label className="block mb-1 text-sm">Default Code</label>
            <textarea value={defaultCodePython} onChange={(e) => setDefaultCodePython(e.target.value)} required rows={6} className="w-full px-3 py-2 bg-gray-800 rounded-md font-mono text-sm" />
            <label className="block mt-4 mb-1 text-sm">Harness Code</label>
            <textarea value={harnessPython} onChange={(e) => setHarnessPython(e.target.value)} required rows={6} className="w-full px-3 py-2 bg-gray-800 rounded-md font-mono text-sm" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Java</h3>
            <label className="block mb-1 text-sm">Default Code</label>
            <textarea value={defaultCodeJava} onChange={(e) => setDefaultCodeJava(e.target.value)} required rows={6} className="w-full px-3 py-2 bg-gray-800 rounded-md font-mono text-sm" />
            <label className="block mt-4 mb-1 text-sm">Harness Code</label>
            <textarea value={harnessJava} onChange={(e) => setHarnessJava(e.target.value)} required rows={6} className="w-full px-3 py-2 bg-gray-800 rounded-md font-mono text-sm" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">C</h3>
            <label className="block mb-1 text-sm">Default Code</label>
            <textarea value={defaultCodeC} onChange={(e) => setDefaultCodeC(e.target.value)} required rows={6} className="w-full px-3 py-2 bg-gray-800 rounded-md font-mono text-sm" />
            <label className="block mt-4 mb-1 text-sm">Harness Code</label>
            <textarea value={harnessC} onChange={(e) => setHarnessC(e.target.value)} required rows={6} className="w-full px-3 py-2 bg-gray-800 rounded-md font-mono text-sm" />
          </div>
        </div>
        
        <button type="submit" className="px-8 py-3 bg-blue-600 rounded-md hover:bg-blue-700 font-semibold">Add Problem</button>
      </form>
    </>
  );
}