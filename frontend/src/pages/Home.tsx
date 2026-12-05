//frontend/src/pages/Home.tsx
import { Link } from "react-router-dom";
import { ArrowUpRight} from "lucide-react";
import Nav from "../components/nav";

const algorithms = [
  {
    id: "001",
    name: "Caesar Cipher",
    type: "SUBSTITUTION CIPHER",
    description: "An encryption technique based on shifting letters by a fixed number of positions.",
    path: "/caesar",
  },
  {
    id: "002",
    name: "Rail Fence Cipher",
    type: "TRANSPOSITION CIPHER",
    description: "A technique that encrypts messages by arranging characters across two rails.",
    path: "/rail-fence",
  },
];

function Home() {
  return (
    <main className="min-h-screen bg-bg text-dark">
      <Nav />
      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
        <p className="text-sm tracking-wide text-[#898477] mb-5">
          INFORMATION SECURITY LABORATORY
        </p>

        <h1 className="font-serif text-5xl md:text-5xl leading-tight max-w-3xl text-dark-brown">
          Classical Cryptography.
        </h1>

        <p className="mt-6 text-[#777468] max-w-lg leading-relaxed">
          An archive of encryption techniques, experiments,
          and transformations. 
        </p>

        <div className="mt-20">
          <div className="flex justify-between border-b border-[#BEB9AA] pb-4 mb-6">
            <span className="text-xs tracking-widest">
              01 — AVAILABLE ALGORITHMS
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {algorithms.map((algo) => (
              <Link
                key={algo.id}
                to={algo.path}
                className="group border border-[#C9C3B5] p-7 md:p-9 hover:bg-[#E9E5DA] transition-colors"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#898477]">
                    ENTRY {algo.id}
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </div>

                <p className="text-xs tracking-widest text-[#898477] mt-12">
                  {algo.type}
                </p>

                <h2 className="font-serif text-3xl mt-3 text-dark-brown">
                  {algo.name}
                </h2>

                <p className="text-sm mt-4 leading-relaxed text-brown">
                  {algo.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t bg-dark border-[#C9C3B5] px-8 md:px-16 py-10 flex justify-between text-xs text-[#898477]">
        <span>CYBER SECURITY LAB</span>
        <span> Built by AAKRITI PANDEY</span>
      </footer>
    </main>
  );
}

export default Home;
