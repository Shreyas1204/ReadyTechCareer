// src/components/ChatInput.tsx
"use client";

import { useState, FormEvent } from 'react';

interface ChatInputProps {
  // We'll pass the submit handler from the parent
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput(''); // Clear input after sending
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-700 rounded-b-lg">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={isLoading ? "Waiting for response..." : "Ask me anything..."}
        disabled={isLoading}
        className="w-full px-4 py-2 rounded bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
      />
    </form>
  );
}