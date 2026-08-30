import React from "react";

const Navbar = () => {
  return (
    <header>
      <nav className="navbar bg-gray-600 text-white p-4 flex justify-between items-center   ">
        <h1>TASKS LU</h1>
        <ul className="flex space-x-4">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/community">Comunity</a>
          </li>
          <li>
            <a href="/tasks">Tasks</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
