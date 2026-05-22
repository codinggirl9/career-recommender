import { useState } from "react";
import { uploadResume, generateRecommendation } from "../services/api";

export default function Dashboard({ userId }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [msg, setMsg] = useState("");
  const [progress, setProgress] = useState(0);

  const handleUpload = async () => {
    if (!file) {
      setMsg("Please select a resume file");
      return;
    }

    try {
      setLoading(true);
      setMsg("");
      setProgress(0);

      await uploadResume(file, userId, setProgress);

      const res = await generateRecommendation(userId);
      setRecommendations(res.recommended_roles);
    } catch (err) {
      console.error(err);
      setMsg("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 pt-10 transition-colors">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Dashboard
      </h1>

      {/* Top cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Upload Resume Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">
            Upload Resume 📄
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Upload your resume to get personalized career recommendations.
          </p>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files[0])}
            className="mb-3 block"
          />

          {file && (
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              Selected: <strong>{file.name}</strong>
            </p>
          )}

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 hover:scale-105 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : "Upload & Analyze"}
          </button>

          {/* Progress bar */}
          {progress > 0 && (
            <div className="mt-4">
              <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs mt-1">{progress}%</p>
            </div>
          )}

          {msg && (
            <p className="mt-3 text-sm text-red-600">
              {msg}
            </p>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">
            Your Profile 👤
          </h2>

          <p className="text-gray-600 dark:text-gray-400">
            User ID:
          </p>

          <p className="text-sm text-gray-800 dark:text-gray-200 break-all mt-1">
            {userId}
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition">
        <h2 className="text-xl font-semibold mb-4">
          Career Recommendations 🚀
        </h2>

        {recommendations.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">
            Upload your resume to see recommendations.
          </p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((role, index) => (
              <li
                key={index}
                className="border border-indigo-200 dark:border-indigo-700 rounded-lg p-4 bg-indigo-50 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 font-medium hover:scale-105 transition"
              >
                {role}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
