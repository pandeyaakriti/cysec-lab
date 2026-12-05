//frontend/src/pages/RailFencePage.tsx
import CipherInterface from "../components/CipherInterface";
import type { LearnData } from "../components/LearnPanel";

function RailFenceVisual() {
  const word = "HELLOWORLD".split("");
  const top = word.filter((_, i) => i % 2 === 0).join("");
  const bottom = word.filter((_, i) => i % 2 === 1).join("");

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div
          className="grid gap-1 min-w-max font-mono"
          style={{ gridTemplateColumns: `repeat(${word.length}, 2.25rem)` }}
        >
          {[0, 1].map((row) =>
            word.map((c, i) => (
              <span
                key={`${row}-${i}`}
                className={`h-9 flex items-center justify-center border ${
                  i % 2 === row
                    ? "border-[#292820] bg-[#292820] text-[#F2EFE7]"
                    : "border-transparent"
                }`}
              >
                {i % 2 === row ? c : ""}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="mt-6 font-mono text-sm space-y-1">
        <p>
          <span className="text-[#898477]">Top rail: </span>
          {top}
        </p>
        <p>
          <span className="text-[#898477]">Bottom rail: </span>
          {bottom}
        </p>
        <p className="pt-2 text-lg">
          <span className="text-[#898477]">Result: </span>
          <span className="font-bold">{top + bottom}</span>
        </p>
      </div>
      <p className="text-xs text-[#777468] mt-2">
        HELLOWORLD zigzags across two rails, then the rails are read one after the other.
      </p>
    </div>
  );
}

const learn: LearnData = {
  steps: [
    {
      title: "Remove the spaces",
      text: "The message is squashed into one continuous string, e.g. HELLO WORLD becomes HELLOWORLD.",
    },
    {
      title: "Zigzag across two rails",
      text: "Put the 1st letter on the top rail, the 2nd on the bottom rail, the 3rd on top again, and keep alternating.",
    },
    {
      title: "Read the rails in order",
      text: "Read the whole top rail from left to right, then the whole bottom rail. That joined text is the ciphertext.",
    },
    {
      title: "Decrypt by splitting and interleaving",
      text: "Cut the ciphertext in half (the top rail gets the extra letter if the length is odd), then take one letter from the top, one from the bottom, and repeat.",
    },
  ],
  visual: <RailFenceVisual />,
};

function RailFencePage() {
  return (
    <CipherInterface
      title="Rail Fence Cipher"
      entry="002"
      description="A transposition cipher that rearranges characters across two alternating rails."
      endpoint="/api/rail-fence"
      learnData={learn}
    />
  );
}

export default RailFencePage;
