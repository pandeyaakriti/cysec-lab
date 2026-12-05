import type { ReactNode } from "react";

export interface LearnStep {
  title: string;
  text: string;
}

export interface LearnData {
  steps: LearnStep[];
  visual: ReactNode;
}

function LearnPanel({ data }: { data: LearnData }) {
  return (
    <div className="mt-8 border border-dark-brown bg-[#FAF9F5] p-6 md:p-8">
      <p className="text-xs tracking-widest text-[#898477]">HOW IT WORKS</p>

      <ol className="mt-6 space-y-5">
        {data.steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span className="font-mono text-sm text-[#898477] pt-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-serif text-xl">{step.title}</h3>
              <p className="text-sm text-brown mt-1 leading-relaxed">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 border-t border-[#C9C3B5] pt-6">
        <p className="text-xs tracking-widest text-[#898477] mb-4">
          WORKED EXAMPLE
        </p>
        {data.visual}
      </div>
    </div>
  );
}

export default LearnPanel;