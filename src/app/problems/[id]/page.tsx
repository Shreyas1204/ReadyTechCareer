// src/app/problems/[id]/page.tsx
import Header from "@/components/Header";
import ProblemDisplay from "@/components/ProblemDisplay";

// The types can stay here or be moved to a shared types file
type TestCase = {
  input: string;
  output: string;
};

type ProblemDetails = {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  testCases: TestCase[];
};

// The data fetching function remains the same
async function getProblem(id: string): Promise<ProblemDetails> {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXT_PUBLIC_URL;
  
  const res = await fetch(`${baseUrl}/api/problems/${id}`, { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error('Failed to fetch problem');
  }
  return res.json();
}

// The page component is now much simpler
export default async function ProblemPage({ params }: { params: { id: string } }) {
  const problem = await getProblem(params.id);

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <Header />
      {/* Pass the server-fetched data to the client component */}
      <ProblemDisplay problem={problem} />
    </div>
  );
}