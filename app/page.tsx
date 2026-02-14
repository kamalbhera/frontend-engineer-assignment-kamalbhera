import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Campaign Analytics Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor and analyze advertising campaign performance
          </p>
        </header>
        <Dashboard />
      </div>
    </main>
  );
}
