//frontend/src/components/CipherInterface.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Copy, LockKeyhole } from "lucide-react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";
interface CipherInterfaceProps {
  title: string;
  entry: string;
  description: string;
  endpoint: string;
  showShift?: boolean;
}

function CipherInterface({
  title,
  entry,
  description,
  endpoint,
  showShift = false,
}: CipherInterfaceProps) {
  const [message, setMessage] = useState<string>("");
  const [shift, setShift] = useState<number>(3);
  const [action, setAction] = useState<"encrypt" | "decrypt">("encrypt");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState(false);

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
    <main className="min-h-screen bg-[#F2EFE7] text-[#292820]">
      <nav className="px-6 md:px-16 py-6 border-b border-[#C9C3B5]">
        <Link to="/" className="font-serif text-xl">
          <LockKeyhole className="inline mr-2" size={18} />
          CIPHER ARCHIVE
        </Link>
      </nav>

      <section className="max-w-3xl mx-auto px-6 py-14">
        <Link
          to="/"
          className="text-sm text-[#777468] hover:text-black flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to archive
        </Link>

        <div className="mt-12">
          <p className="text-xs tracking-widest text-[#898477]">
            ENTRY {entry}
          </p>

          <h1 className="font-serif text-5xl mt-4">
            {title}
          </h1>

          <p className="text-[#777468] mt-4 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-12 border-t border-[#C9C3B5] pt-8">
          <p className="text-xs tracking-widest mb-4">
            MESSAGE INPUT
          </p>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message here..."
            rows={5}
            className="w-full bg-[#FAF9F5] border border-[#C9C3B5] p-4 outline-none focus:border-[#777468] resize-none"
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
                      ? "bg-[#292820] text-[#F2EFE7] border-[#292820]"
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
            className="mt-8 w-full bg-[#292820] text-[#F2EFE7] py-4 hover:bg-[#454337] disabled:opacity-50"
          >
            {loading ? "PROCESSING..." : "PROCESS MESSAGE →"}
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