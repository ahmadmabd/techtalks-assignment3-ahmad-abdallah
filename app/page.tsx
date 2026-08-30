import React from "react";
import Link from "next/link";
const page = () => {
  return (
    <section className="flex flex-col p-4 min-h-screen  gap-5 items-center justify-center">
      <h1 className="text-3xl font-semibold py-3 px-3">
        Welcome to the lebanese university's platform
      </h1>
      <p className="py-3 px-3">
        Here each student can find his or her tasks for this educational year
      </p>
      <ul className="flex space-x-6 mt-4">
        <li>
          <Link
            href="/tasks"
            className="bg-blue-500 hover:bg-blue-700 text-white p-4 rounded-lg"
          >
            Tasks
          </Link>
        </li>
        <li>
          <Link
            href="/community"
            className="bg-green-500 hover:bg-green-700 text-white p-4 rounded-lg"
          >
            Community
          </Link>
        </li>
      </ul>
    </section>
  );
};

export default page;
