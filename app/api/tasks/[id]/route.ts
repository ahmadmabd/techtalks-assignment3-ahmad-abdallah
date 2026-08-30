import { NextResponse } from "next/server";
import { tasks } from "@/data/task";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const task = tasks.find((item) => item.id === Number(id));
  if (!task) {
    return Response.json({ message: "task not found" }, { status: 404 });
  }
  return Response.json({ data: task }, { status: 200 });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await request.json();
  const task = tasks.find((item) => item.id === Number(id));

  if (!task) {
    return NextResponse.json({ message: "task not found" }, { status: 404 });
  }
  if (body.title === undefined && body.completed === undefined) {
    return Response.json(
      { message: "provide title or completed" },
      { status: 400 },
    );
  }
  if (body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      return Response.json(
        { message: "title should not be empty" },
        { status: 400 },
      );
    }
    task.title = body.title;
  }
  if (body.completed !== undefined) {
    if (typeof body.completed !== "boolean") {
      return Response.json(
        { message: "completed should be True or False" },
        { status: 400 },
      );
    }
    task.completed = body.completed;
  }
  return Response.json(
    { message: "Task updated successfully", data: task },
    { status: 200 },
  );
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const index = tasks.findIndex((item) => item.id === Number(id));
  if (index === -1) {
    return Response.json({ message: "Task not found" }, { status: 404 });
  }
  tasks.splice(index, 1);
  return Response.json(
    { message: "Task deleted successfully", data: tasks },
    { status: 200 },
  );
}
