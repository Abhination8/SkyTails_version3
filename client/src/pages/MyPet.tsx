import React from "react";

export default function MyPet() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">My Pet</h2>

      <div className="space-y-4 max-w-md">
        <input placeholder="Breed" className="w-full p-3 border rounded-lg" />

        <textarea
          placeholder="Health Notes"
          className="w-full p-3 border rounded-lg"
        />

        <div className="p-6 border rounded-lg text-center">
          Upload Avatar (mock)
        </div>
      </div>
    </div>
  );
}
