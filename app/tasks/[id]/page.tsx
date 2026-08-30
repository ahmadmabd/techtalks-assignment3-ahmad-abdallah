import React from "react";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const response = await fetch(`http://localhost:3000/api/tasks/${id}`);
  const result = await response.json();
  return (
    <section className="flex flex-col px-5 py-5 g-10 items-center pt-10">
      <h1 className="text-3xl font-bold">Title:{result.data.title}</h1>
      <h1 className="text-3xl font-bold">
        Status:{result.data.completed ? "completed" : "Not completed"}
      </h1>
      <p className="text-xl font-semibold mt-3">
        Description:{result.data.description}
      </p>
    </section>
  );
};
export default Page;
