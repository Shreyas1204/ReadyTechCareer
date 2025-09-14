// src/app/problems/page.tsx
import Header from "@/components/Header";
import Link from "next/link";

// Define a type for our problem data for type safety
type Problem = {
  id: string;
  title: string;
  difficulty: string;
};

// This function fetches the problems from our API
async function getProblems() {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXT_PUBLIC_URL;
  
  const url = `${baseUrl}/api/problems`;
  
  console.log("Fetching problems from URL:", url);

  try {
    const res = await fetch(url, { cache: 'no-store' });
    
    if (!res.ok) {
      console.error("Fetch failed with status:", res.status, res.statusText);
      throw new Error('Failed to fetch problems');
    }
    return res.json();
  } catch (error) {
    console.error("Error in getProblems:", error);
    throw new Error('Failed to fetch problems due to a network or server error.');
  }
}

export default async function ProblemsPage() {
  const problems: Problem[] = await getProblems();

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Coding Problems</h1>
        <div className="bg-gray-800 rounded-lg shadow-md">
          <ul>
            {problems.map((problem, index) => (
              <li key={problem.id} className={`border-b border-gray-700 last:border-b-0`}>
                <Link href={`/problems/${problem.id}`} className="block">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-700 transition-colors">
                    <span className="font-medium">{index + 1}. {problem.title}</span>
                    <span 
                      className={`px-3 py-1 text-sm rounded-full
                        ${problem.difficulty === 'Easy' ? 'bg-green-800 text-green-200' : ''}
                        ${problem.difficulty === 'Medium' ? 'bg-yellow-800 text-yellow-200' : ''}
                        ${problem.difficulty === 'Hard' ? 'bg-red-800 text-red-200' : ''}
                      `}
                    >
                      {problem.difficulty}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}