import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Workload from "./pages/Workload";
import Results from "./pages/Results";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <h1 className="text-xl font-bold">
          Meterline<span className="text-blue-500">.</span>
        </h1>
        <span className="text-sm text-slate-400">
          LLM Cost Optimizer
        </span>
      </nav>

      <main className="flex flex-col items-center text-center px-6 pt-28">
        <div className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          Optimize your AI spending
        </div>

        <h2 className="mt-8 max-w-3xl text-5xl font-bold leading-tight">
          Reduce Your LLM API Costs
          <span className="text-blue-500">
            {" "}Without Sacrificing Quality.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-slate-400">
          Analyze your AI workload, discover cheaper model alternatives,
          and identify opportunities to save money on your LLM API usage.
        </p>

        <Link
          to="/workload"
          className="mt-10 rounded-lg bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700 transition"
        >
          Analyze My Workload →
        </Link>

        <p className="mt-4 text-sm text-slate-500">
          Free analysis · No account required
        </p>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workload" element={<Workload />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;