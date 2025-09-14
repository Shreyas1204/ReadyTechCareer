// src/app/admin/add-problem/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import AddProblemForm from "@/components/AddProblemForm";

export default async function AddProblemPage() {
  const user = await currentUser();

  // This check is correct and will work
  if (user?.publicMetadata?.role !== 'admin') {
    redirect('/');
  }

  // If they are an admin, show the page
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Add New Coding Problem</h1>
        <AddProblemForm />
      </main>
    </div>
  );
}