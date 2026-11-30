"use client";

import { useState } from "react";

function Counter({ users }) {
  const [count, setCount] = useState(0);

  return (
    <div className="mb-10">
      <p className="text-lg text-primary-200 mb-3">Users: {users}</p>
      <button
        className="bg-accent-500 px-6 py-3 text-primary-800 font-semibold"
        onClick={() => setCount(count + 1)}
      >
        {count}
      </button>
    </div>
  );
}

export default Counter;
