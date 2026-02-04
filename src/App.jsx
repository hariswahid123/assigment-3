import { useState } from "react";

export default function App() {
  const [data, setData] = useState("Click a button to load data...");
  const [loading, setLoading] = useState(false);

  async function fetchData(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
  }

  // 🔹 Simple async/await
  const loadUser = async () => {
    setLoading(true);
    try {
      const user = await fetchData(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      setData(JSON.stringify(user, null, 2));
    } catch (err) {
      setData(err.message);
    }
    setLoading(false);
  };

  // 🔹 Promise.all()
  const loadAll = async () => {
    setLoading(true);
    try {
      const [user, posts] = await Promise.all([
        fetchData("https://jsonplaceholder.typicode.com/users/1"),
        fetchData("https://jsonplaceholder.typicode.com/posts?userId=1"),
      ]);

      setData(
        `User: ${user.name}\nTotal Posts: ${posts.length}`
      );
    } catch (err) {
      setData(err.message);
    }
    setLoading(false);
  };

  // 🔹 Promise.race()
  const loadRace = async () => {
    setLoading(true);
    try {
      const result = await Promise.race([
        fetchData("https://jsonplaceholder.typicode.com/posts/1"),
        fetchData("https://jsonplaceholder.typicode.com/comments/1"),
      ]);
      setData(JSON.stringify(result, null, 2));
    } catch (err) {
      setData(err.message);
    }
    setLoading(false);
  };

  // 🔹 Promise.any()
  const loadAny = async () => {
    setLoading(true);
    try {
      const result = await Promise.any([
        fetchData("https://wrong-url.com"),
        fetchData("https://jsonplaceholder.typicode.com/users/2"),
      ]);
      setData(JSON.stringify(result, null, 2));
    } catch {
      setData("All promises failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Async JavaScript Project
        </h1>

        <div className="flex flex-wrap gap-3 justify-center mb-4">
          <button onClick={loadUser} className="btn">Load User</button>
          <button onClick={loadAll} className="btn">Promise.all()</button>
          <button onClick={loadRace} className="btn">Promise.race()</button>
          <button onClick={loadAny} className="btn">Promise.any()</button>
        </div>

        <pre className="bg-gray-900 text-green-400 p-4 rounded-md text-sm overflow-auto">
          {loading ? "Loading..." : data}
        </pre>
      </div>
    </div>
  );
}
