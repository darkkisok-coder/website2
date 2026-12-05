
"use client";

import { useState } from "react";

type Verification = {
  phrase: string;
  robloxUsername: string;
  robloxUserId: string;
  expiresAt: string;
};

export default function VerifyPage() {
  const [robloxUsername, setRobloxUsername] = useState("");
  const [verification, setVerification] =
    useState<Verification | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function startVerification() {
    setLoading(true);
    setMessage("");
    setVerification(null);

    try {
      const response = await fetch("/api/roblox/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ robloxUsername }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Could not start verification.");
      } else {
        setVerification(data);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function finishVerification() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/roblox/verify", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Verification failed.");
      } else {
        setMessage(
          `Successfully verified @${data.robloxUsername}!`
        );
        setVerification(null);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950 p-6 text-white">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8">
        <h1 className="mb-2 text-3xl font-bold">
          Verify your Roblox account
        </h1>

        <p className="mb-6 text-gray-400">
          Link your Roblox account to GameHub.
        </p>

        {!verification ? (
          <div className="space-y-4">
            <label className="block text-sm text-gray-300">
              Roblox username
            </label>

            <input
              value={robloxUsername}
              onChange={(event) =>
                setRobloxUsername(event.target.value)
              }
              placeholder="Enter your Roblox username"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none focus:border-blue-500"
            />

            <button
              onClick={startVerification}
              disabled={loading || !robloxUsername.trim()}
              className="w-full rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Start verification"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-300">
              Put this phrase in your Roblox profile bio:
            </p>

            <div className="rounded-lg bg-gray-800 p-4 text-center text-xl font-bold tracking-wide">
              {verification.phrase}
            </div>

            <a
              href={`https://www.roblox.com/users/${verification.robloxUserId}/profile`}
              target="_blank"
              rel="noreferrer"
              className="block text-center text-blue-400 underline"
            >
              Open your Roblox profile
            </a>

            <p className="text-sm text-gray-400">
              Expires at:{" "}
              {new Date(
                verification.expiresAt
              ).toLocaleTimeString()}
            </p>

            <button
              onClick={finishVerification}
              disabled={loading}
              className="w-full rounded-lg bg-green-600 p-3 font-semibold hover:bg-green-500 disabled:opacity-50"
            >
              {loading ? "Checking..." : "Verify account"}
            </button>
          </div>
        )}

        {message && (
          <p className="mt-4 text-center text-sm text-yellow-400">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}

