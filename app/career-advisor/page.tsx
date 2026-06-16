"use client";

import ReactMarkdown from "react-markdown";

import { useState } from "react";

export default function CareerAdvisorPage() {
const [question, setQuestion] = useState("");
const [response, setResponse] = useState("");
const [loading, setLoading] = useState(false);

const askAI = async () => {
  if (!question.trim()) return;

  setLoading(true);
  setResponse("");

  try {
    const res = await fetch("/api/career-advisor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: question,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setResponse(
        data.answer || "Something went wrong."
      );
    } else {
      setResponse(
        data.answer || "No response received."
      );
    }
  } catch (error) {
    console.error(error);

    setResponse(
      "Unable to connect to AI service."
    );
  }

  setLoading(false);
};

return (
  <main className="min-h-screen bg-gray-100 p-8">
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">
      <h1 className="text-4xl font-bold mb-6 text-black">
        NayePankh AI Career Assistant
      </h1>

      <p className="text-gray-600 mb-6">
        Powered by Artificial Intelligence to help students
        explore careers, learn future-ready skills, and build
        professional roadmaps.
      </p>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask about careers, skills, jobs, future opportunities..."
        className="w-full border rounded-lg p-4 h-40 text-black"
      />

      <div className="mt-4 text-sm text-gray-500">
        Examples:
        <ul className="list-disc ml-5 mt-2">
          <li>I want to become a Data Scientist.</li>
          <li>What skills should a Full Stack Developer learn?</li>
          <li>I am interested in Cybersecurity.</li>
          <li>Which career is best after B.Tech CSE?</li>
        </ul>
      </div>

      <button
        onClick={askAI}
        disabled={loading}
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? "Thinking..." : "🚀 Generate Career Guidance"}
      </button>

      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
        <h2 className="font-bold text-xl text-black mb-3">
          AI Response
        </h2>

        <div className="prose max-w-none">
          {response ? (
            <ReactMarkdown>
              {response}
            </ReactMarkdown>
          ) : (
            "AI response will appear here."
          )}
        </div>
      </div>
    </div>
  </main>
);
}
