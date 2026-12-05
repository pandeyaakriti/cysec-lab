//frontend/src/pages/CeaserPage.tsx
import { useState } from "react";
import CipherInterface from "../components/CipherInterface";
import type { LearnData } from "../components/LearnPanel";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function CaesarVisual() {
  const [shift, setShift] = useState(3);
  const word = "HELLO".split("");
  const swap = (c: string) => ALPHABET[(ALPHABET.indexOf(c) + shift) % 26];

  return (
    <div>
      <div className="flex items-center gap-4 mb-5">
        <label className="text-xs tracking-widest" htmlFor="learn-shift">
          SHIFT: {shift}
        </label>
        <input
          id="learn-shift"
          type="range"
          min={0}
          max={25}
          value={shift}
          onChange={(e) => setShift(Number(e.target.value))}
          className="w-48 accent-[#292820]"
        />
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-max font-mono text-sm">
          <p className="text-[10px] tracking-widest text-[#898477] mb-1">PLAIN</p>
          <div className="flex">
            {ALPHABET.map((c) => (
              <span
                key={c}
                className={`w-7 h-8 flex items-center justify-center border border-[#C9C3B5] ${
                  word.includes(c) ? "bg-[#292820] text-[#F2EFE7]" : ""
                }`}
              >
                {c}
              </span>
            ))}
          </div>

          <p className="text-[10px] tracking-widest text-[#898477] mt-3 mb-1">
            CIPHER (shifted by {shift})
          </p>
          <div className="flex">
            {ALPHABET.map((c, i) => (
              <span
                key={c}
                className={`w-7 h-8 flex items-center justify-center border border-[#C9C3B5] ${
                  word.includes(c) ? "bg-[#E9E5DA]" : ""
                }`}
              >
                {ALPHABET[(i + shift) % 26]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 font-mono text-lg flex-wrap">
        <span>{word.join(" ")}</span>
        <span className="text-[#898477]">→</span>
        <span className="font-bold">{word.map(swap).join(" ")}</span>
      </div>
      <p className="text-xs text-[#777468] mt-2">
        Drag the slider and watch every letter move by the same amount.
      </p>
    </div>
  );
}

const learn: LearnData = {
  steps: [
    {
      title: "Pick a shift (the key)",
      text: "Choose a number from 0 to 25. Both sender and receiver must know it. With a shift of 3, A becomes D.",
    },
    {
      title: "Line up two alphabets",
      text: "Write the normal alphabet, then the same alphabet slid along by your shift underneath it.",
    },
    {
      title: "Swap every letter",
      text: "Find each letter of your message in the top row and replace it with the letter below it. At the end of the alphabet it wraps around, so X, Y, Z become A, B, C with a shift of 3.",
    },
    {
      title: "Decrypt by going backwards",
      text: "The receiver shifts every letter back by the same number to recover the original message.",
    },
  ],
  visual: <CaesarVisual />,
};

function CaesarPage() {
  return (
    <CipherInterface
      title="Caesar Cipher"
      entry="001"
      description="A substitution cipher that shifts each letter by a fixed number of positions in the alphabet."
      endpoint="/api/caesar"
      showShift={true}
      learnData={learn}
    />
  );
}

export default CaesarPage;