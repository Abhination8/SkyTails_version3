import React, { useState } from "react";

export default function MyCareFund() {
  const [amount, setAmount] = useState(10);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">My Care Fund</h2>

      <p className="mb-4">Monthly Contribution: ${amount}</p>

      <input
        type="range"
        min="5"
        max="15"
        step="5"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-full"
      />

      <div className="mt-6 space-x-4">
        <button className="px-4 py-2 border rounded-lg">Conservative</button>
        <button className="px-4 py-2 border rounded-lg">Balanced</button>
        <button className="px-4 py-2 border rounded-lg">Growth</button>
      </div>
    </div>
  );
}
