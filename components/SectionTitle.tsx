import Reveal from "./Reveal";

export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="mb-12">
      <h2 className="font-display text-4xl font-light tracking-tight sm:text-6xl">{children}</h2>
    </Reveal>
  );
}
