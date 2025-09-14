// src/components/Chat.tsx
"use client";

import { useState, useEffect, FormEvent, useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import { CodeBlock } from './CodeBlock';
import ChatInput from './ChatInput'; // Step 1: Import the new component

// Define the structure of a chat message
interface Message {
  id: string;
  message: string;
  response: string;
  createdAt: string | Date;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Fetch chat history when the component mounts
  useEffect(() => {
    const fetchChatHistory = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('/api/chat');
        if (!res.ok) throw new Error('Failed to fetch history');
        const data = await res.json();
        setMessages(data);
      } catch (error) {
        toast.error("Couldn't load your chat history.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchChatHistory();
  }, []);
  
  // Scroll to the bottom of the chat on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Step 2: Create a new handler to pass to the ChatInput component
  const handleSendMessage = async (message: string) => {
    setIsLoading(true);
    const optimisticMessage: Message = { 
      id: 'optimistic-id', 
      message: message, 
      response: '...',
      createdAt: new Date()
    };
    
    setMessages(prev => [...prev, optimisticMessage]);
    const loadingToast = toast.loading("Thinking...");

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message }),
      });

      if (!res.ok) throw new Error('Failed to get response');
      const data = await res.json();
      
      setMessages(prev => prev.map(msg => msg.id === 'optimistic-id' ? data : msg));
      toast.dismiss(loadingToast);

    } catch (error) {
      setMessages(prev => prev.filter(msg => msg.id !== 'optimistic-id'));
      toast.error("Something went wrong. Please try again.", { id: loadingToast });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-3xl mx-auto my-4">
      <Toaster position="top-center" />
      <div className="flex-grow overflow-y-auto p-4 space-y-6 bg-gray-800 rounded-t-lg">
        {isLoading && messages.length === 0 && <p className="text-center text-gray-400">Loading history...</p>}
        {messages.map((msg) => (
          <div key={msg.id}>
            <p className="text-blue-300 font-semibold">You:</p>
            <p className="ml-2">{msg.message}</p>
            <p className="text-green-300 font-semibold mt-2">AI:</p>
            <div className="ml-2 prose prose-invert max-w-none">
              <ReactMarkdown
                rehypePlugins={[rehypeRaw]}
                components={{
                  code(props) {
                    const { children, className, ...rest } = props;
                    const match = /language-(\w+)/.exec(className || '');
                    return match ? (
                      <CodeBlock
                        language={match[1]}
                        value={String(children).replace(/\n$/, '')}
                      />
                    ) : (
                      <code {...rest} className={className}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {msg.response}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      {/* Step 3: Replace the old form with the new ChatInput component */}
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}