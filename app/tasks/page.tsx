import Link from "next/link";

const Page = async () => {
  const response = await fetch("http://localhost:3000/api/tasks");
  const result = await response.json();
  return (
    <main className="min-h-screen p-10">
      <h1 className="mb-4 text-3xl font-bold">Your Tasks</h1>

      <p className="mb-6">Your tasks for this year are:</p>

      <div className="space-y-4">
        {result.data.map((task: any) => (
          <div key={task.id} className="rounded-lg border p-4 shadow-sm">
            <h2 className="text-xl font-semibold">{task.title}</h2>

            <p className="mt-2">
              Status: {task.completed ? "✅ Completed" : "⏳ Not completed"}
            </p>
            <Link href={`/tasks/${task.id}`}>Task details</Link>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Page;
