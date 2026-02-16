import React from "react";

export default function ProfileVerification() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Profile & Verification</h2>

      <div className="space-y-4 max-w-md">
        <input placeholder="Address" className="w-full p-3 border rounded-lg" />

        <input
          placeholder="Phone Number"
          className="w-full p-3 border rounded-lg"
        />

        <div className="p-6 border rounded-lg text-center">
          Upload ID (mock)
        </div>
      </div>
    </div>
  );
}
