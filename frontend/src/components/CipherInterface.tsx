//frontend/src/components/CipherInterface.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Check, Copy} from "lucide-react";
import LearnPanel from "./LearnPanel";
import type { LearnData } from "./LearnPanel";
const API_URL = import.meta.env.VITE_API_URL;
import Nav from "./nav";

interface CipherInterfaceProps {
  title: string;
  entry: string;
  description: string;
  endpoint: string;
  showShift?: boolean;
  learnData?: LearnData;
}

function CipherInterface({
  title,
  entry,
  description,
  endpoint,
  showShift = false,
  learnData,
}: CipherInterfaceProps) {
  const [message, setMessage] = useState<string>("");
  const [shift, setShift] = useState<number>(3);
  const [action, setAction] = useState<"encrypt" | "decrypt">("encrypt");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [showLearn, setShowLearn] = useState(false);
  async function handleSubmit() {
  if (!message.trim()) {
    setError("Please enter a message first.");
    return;
  }

  setLoading(true);
  setError("");
  setResult("");

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, action, shift: Number(shift) }),
    });

    const data = await response.json();

    if (!response.ok) {
      // FastAPI validation errors come back as { detail: [...] }
      const detail = Array.isArray(data.detail)
        ? data.detail.map((d: { msg: string }) => d.msg).join(", ")
        : data.detail;
      throw new Error(detail || "Something went wrong.");
    }

    setResult(data.result);
  } catch (err) {
    setError(err instanceof Error ? err.message : "Unable to connect to the backend.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  try {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  } catch {
    setError("Could not copy to clipboard.");
  }
}

  return (
    <main className="min-h-screen bg-bg text-dark-brown">
      <Nav />

      <section className="max-w-3xl mx-auto px-6 py-14">
        <Link
          to="/"
          className="text-sm text-[#777468] hover:text-dark flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to archive
        </Link>

        <div className="mt-12">
        <p className="text-xs tracking-widest text-[#898477]">ENTRY {entry}</p>

        <div className="mt-4 flex flex-wrap items-center gap-4">
            <h1 className="font-serif text-5xl">{title}</h1>

            {learnData && (
            <button
                onClick={() => setShowLearn((v) => !v)}
                aria-expanded={showLearn}
                className={`flex items-center gap-2 border border-dark-brown px-4 py-2 text-xs tracking-widest transition-colors ${
                showLearn
                    ? "bg-brown text-[#F2EFE7]"
                    : "hover:bg-[#E9E5DA]"
                }`}
            >
                <BookOpen size={14} />
                {showLearn ? "CLOSE" : "LEARN"}
            </button>
            )}
        </div>

        <p className="text-brown mt-4 leading-relaxed">{description}</p>

        {learnData && showLearn && <LearnPanel data={learnData} />}
        </div>

        <div className="mt-12 border-t border-dark-brown pt-8">
          <p className="text-xs tracking-widest mb-4">
            MESSAGE INPUT
          </p>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message here..."
            rows={5}
            className="w-full bg-[#FAF9F5] border border-dark-brown p-4 outline-none focus:border-[#777468] resize-none"
          />

          {showShift && (
            <div className="mt-6">
              <label className="text-xs tracking-widest">
                SHIFT VALUE
              </label>
              <input
                type="number"
                min="0"
                max="25"
                value={shift}
                onChange={(e) => setShift(Number(e.target.value))}
                className="block mt-3 w-28 p-3 bg-[#FAF9F5] border border-[#C9C3B5] outline-none"
              />
            </div>
          )}

          <div className="mt-8">
            <p className="text-xs tracking-widest mb-4">
              OPERATION
            </p>

            <div className="flex gap-3">
              {(["encrypt", "decrypt"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setAction(item);
                    setResult("");
                    setError("");
                  }}
                  className={`px-6 py-3 border text-sm capitalize transition-colors ${
                    action === item
                      ? "bg-brown text-[#F2EFE7] hover:bg-dark-brown"
                      : "border-[#C9C3B5] hover:bg-[#E9E5DA]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-8 w-full bg-brown text-[#F2EFE7] py-4 hover:bg-dark-brown disabled:opacity-50"
          >
            {loading ? "PROCESSING..." : "PROCESS MESSAGE "}
          </button>

          {error && (
            <p className="mt-5 text-sm text-red-700">{error}</p>
          )}

          {result && (
            <div className="mt-10 border border-[#C9C3B5] p-6 bg-[#E9E5DA]">
              <div className="flex justify-between items-center">
                <p className="text-xs tracking-widest">
                  {action === "encrypt" ? "ENCRYPTED" : "DECRYPTED"} OUTPUT
                </p>

                <button onClick={copyResult} title="Copy result">
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>

              <p className="font-mono text-xl mt-5 break-all">
                {result}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default CipherInterface;