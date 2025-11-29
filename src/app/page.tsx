//トップページにURL入力フォームを作る
"use client";

import { useState } from "react";

export default function HomePage() {
  const [url, setUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // API に送信
    const res = await fetch("/api/check-affiliate", {
      method: "POST",
      body: JSON.stringify({ url }),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    alert(`アフィリンク判定: ${data.isAffiliate ? "あり" : "なし"}\n抽出リンク: ${data.links.join(", ")}`);
  };

  return (
    <main className="max-w-2xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">アフィリエイトリンク判定ツール</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URLを入力"
          className="border p-2 rounded"
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">判定する</button>
      </form>
    </main>
  );
}
