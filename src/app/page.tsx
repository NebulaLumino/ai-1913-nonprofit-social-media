"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ orgName: "", platform: "", campaignGoal: "", impactStory: "", audienceType: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.orgName || !form.impactStory) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "nonprofit-social-media", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(15deg, 70%, 55%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Nonprofit Social Media Post Generator</h1>
          <p className="text-gray-400 mt-1">Create engaging, on-brand social media content for nonprofit campaigns</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Organization Name *</label>
              <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="e.g. Red Cross, local food bank" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Platform *</label>
              <select name="platform" value={form.platform} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition">
                <option value="">Select platform...</option>
                <option>Instagram</option>
                <option>Facebook</option>
                <option>Twitter / X</option>
                <option>LinkedIn</option>
                <option>TikTok</option>
                <option>Bluesky</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Impact Story *</label>
            <textarea name="impactStory" value={form.impactStory} onChange={handleChange} rows={3} placeholder="Tell your story — who you helped, what changed, why it matters..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Campaign Goal</label>
              <select name="campaignGoal" value={form.campaignGoal} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition">
                <option value="">Select goal...</option>
                <option>Awareness</option>
                <option>Donations / Fundraising</option>
                <option>Volunteer Recruitment</option>
                <option>Event Promotion</option>
                <option>Story Sharing</option>
                <option>Advocacy / Policy</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Audience Type</label>
              <select name="audienceType" value={form.audienceType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500 transition">
                <option value="">Select audience...</option>
                <option>General Public</option>
                <option>Donors</option>
                <option>Volunteers</option>
                <option>Community Partners</option>
                <option>Media / Press</option>
                <option>Young Professionals</option>
              </select>
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(15deg, 70%, 55%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Generating Posts..." : "Generate Social Media Posts"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(15deg, 70%, 55%)" }}>Generated Posts</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
