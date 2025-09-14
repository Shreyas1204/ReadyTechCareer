// src/app/chat/page.tsx
import Chat from "@/components/Chat";
import Header from "@/components/Header";

export default function ChatPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="flex-grow">
        <Chat />
      </main>
    </div>
  );
}