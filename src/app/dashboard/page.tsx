// src/app/dashboard/page.tsx
import { UserButton } from "@clerk/nextjs";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 p-8">
      <h1 className="text-2xl font-bold">Welcome to your Dashboard</h1>
      <p>This page is protected. You can only see it if you are logged in.</p>
      <div className="w-fit">
        {/* Mount the UserButton component */}
    <UserButton afterSignOutUrl="/" />
      </div>
    </div>
  );
}