import { tasks } from "@/data/task";
export async function GET() {
  return Response.json({ data: tasks }, { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.title || body.title.trim() === "") {
    return Response.json({ message: "title is empty" }, { status: 400 });
  }
  const newTask = {
    id: tasks.length + 1,
    title: body.title,
    completed: body.completed,
    description: body.description,
  };
  tasks.push(newTask);
  return Response.json({ data: newTask }, { status: 201 });
}
