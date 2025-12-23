type SearchMode = "keyword" | "semantic" | "hybrid";

interface SearchModeToggleProps {
  mode: SearchMode;
  onModeChange: (mode: SearchMode) => void;
}

export default function SearchModeToggle({ mode, onModeChange }: SearchModeToggleProps) {
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-lg glass-panel border border-border/50">
      <button
        onClick={() => onModeChange("keyword")}
        className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
          mode === "keyword"
            ? "bg-primary/10 glow-border text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
        }`}
      >
        Keyword
      </button>
      
      <button
        onClick={() => onModeChange("semantic")}
        className={`px-4 py-2 rounded-md text-sm font-semibold transition-all inline-flex items-center gap-2 ${
          mode === "semantic"
            ? "bg-secondary/10 glow-border-secondary text-secondary"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
        }`}
      >
        <span className="text-lg">🧠</span>
        Semantic
      </button>
      
      <button
        onClick={() => onModeChange("hybrid")}
        className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${
          mode === "hybrid"
            ? "bg-primary/10 glow-border text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
        }`}
      >
        Hybrid
      </button>
    </div>
  );
}
