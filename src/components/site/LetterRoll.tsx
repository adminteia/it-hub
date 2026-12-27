export default function LetterRoll({ text }: { text: string }) {
  return (
    <span className="nx-roll" aria-hidden="true">
      {text.split("").map((letter, index) => (
        <span key={`${letter}-${index}`} style={{ transitionDelay: `${index * 18}ms` }}>
          {letter}
        </span>
      ))}
    </span>
  );
}
