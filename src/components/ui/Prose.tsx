import { cn } from "@/lib/utils";

type ProseProps = {
  children: string;
  className?: string;
};

function renderBlock(block: string, index: number) {
  const trimmed = block.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("### ")) {
    return <h3 key={index}>{trimmed.slice(4)}</h3>;
  }

  if (trimmed.startsWith("## ")) {
    return <h2 key={index}>{trimmed.slice(3)}</h2>;
  }

  const lines = trimmed.split("\n");
  if (lines.length > 0 && lines.every((line) => line.trim().startsWith("- "))) {
    return (
      <ul key={index}>
        {lines.map((line, lineIndex) => (
          <li key={lineIndex}>{line.trim().slice(2)}</li>
        ))}
      </ul>
    );
  }

  return (
    <p key={index}>
      {trimmed.split("\n").map((line, lineIndex, array) => (
        <span key={lineIndex}>
          {line}
          {lineIndex < array.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}

export function Prose({ children, className }: ProseProps) {
  const blocks = children.split(/\n\s*\n/);

  return (
    <div className={cn("prose-custom", className)}>
      {blocks.map((block, index) => renderBlock(block, index))}
    </div>
  );
}