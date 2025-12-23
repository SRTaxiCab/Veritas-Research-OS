import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, ExternalLink, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import CitationPopover from "./CitationPopover";

type SearchMode = "keyword" | "semantic" | "hybrid";

interface SearchResultsProps {
  searchMode: SearchMode;
  query: string;
}

interface ResultItem {
  id: string;
  title: string;
  snippet: string;
  score: number;
  source: string;
  date: string;
  citations: Array<{
    id: string;
    passage: string;
    page: number;
  }>;
  rationale: {
    keyword: boolean;
    semantic: boolean;
    recency: boolean;
    reliability: boolean;
  };
}

const mockResults: ResultItem[] = [
  {
    id: "1",
    title: "Advanced Research on Hybrid Intelligence Systems",
    snippet: "This comprehensive study explores the integration of semantic understanding with traditional keyword-based retrieval methods...",
    score: 0.94,
    source: "Journal of AI Research",
    date: "2024-01-15",
    citations: [
      { id: "c1", passage: "Hybrid approaches demonstrate 40% improvement over single-method systems in complex query scenarios.", page: 12 },
      { id: "c2", passage: "The convergence of multiple signal sources enhances detection accuracy significantly.", page: 15 }
    ],
    rationale: {
      keyword: true,
      semantic: true,
      recency: true,
      reliability: true
    }
  },
  {
    id: "2",
    title: "Cross-Source Verification Methods in Intelligence Analysis",
    snippet: "Modern intelligence operations require robust methods for verifying information across multiple independent sources...",
    score: 0.87,
    source: "Intelligence Quarterly",
    date: "2024-01-10",
    citations: [
      { id: "c3", passage: "Multi-source triangulation reduces false positives by up to 60% in convergence detection.", page: 8 }
    ],
    rationale: {
      keyword: true,
      semantic: true,
      recency: false,
      reliability: true
    }
  },
  {
    id: "3",
    title: "Temporal Analysis in Information Retrieval Systems",
    snippet: "Time-based patterns provide crucial context for understanding information relationships and detecting emerging trends...",
    score: 0.81,
    source: "Data Science Today",
    date: "2023-12-20",
    citations: [
      { id: "c4", passage: "Temporal windows of 12-24 hours show optimal balance for real-time intelligence monitoring.", page: 23 }
    ],
    rationale: {
      keyword: false,
      semantic: true,
      recency: false,
      reliability: true
    }
  }
];

function getScoreColor(score: number): string {
  if (score >= 0.9) return "from-green-500 to-green-400";
  if (score >= 0.7) return "from-yellow-500 to-yellow-400";
  return "from-red-500 to-red-400";
}

function getScoreGlow(score: number): string {
  if (score >= 0.9) return "shadow-[0_0_12px_-2px_rgb(34,197,94)]";
  if (score >= 0.7) return "shadow-[0_0_12px_-2px_rgb(234,179,8)]";
  return "shadow-[0_0_12px_-2px_rgb(239,68,68)]";
}

export default function SearchResults({ searchMode, query }: SearchResultsProps) {
  const [expandedResults, setExpandedResults] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedResults);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedResults(newExpanded);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          Search Results
          <span className="text-muted-foreground text-base ml-2">
            ({mockResults.length} results for "{query}")
          </span>
        </h2>
        <Badge variant="outline" className="text-sm">
          Mode: <span className="capitalize ml-1 text-primary">{searchMode}</span>
        </Badge>
      </div>

      <div className="space-y-4">
        {mockResults.map((result, index) => (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            className="glass-panel border border-border/50 rounded-lg p-6 hover:border-primary/30 transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Score Badge */}
              <div className={`flex-shrink-0 h-14 w-14 rounded-full bg-gradient-to-br ${getScoreColor(result.score)} flex items-center justify-center ${getScoreGlow(result.score)}`}>
                <span className="text-background font-bold mono text-lg">
                  {result.score.toFixed(2)}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-bold leading-tight">
                    {result.title}
                  </h3>
                  <button className="flex-shrink-0 p-2 hover:bg-primary/10 rounded-lg transition-colors">
                    <ExternalLink className="h-4 w-4 text-primary" />
                  </button>
                </div>

                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {result.snippet}
                </p>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-xs mono text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {result.source}
                  </span>
                  <span>{result.date}</span>
                </div>

                {/* Citations */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {result.citations.map((citation) => (
                    <CitationPopover
                      key={citation.id}
                      passage={citation.passage}
                      source={result.source}
                      page={citation.page}
                    />
                  ))}
                </div>

                {/* Why This Result Toggle */}
                <button
                  onClick={() => toggleExpanded(result.id)}
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  {expandedResults.has(result.id) ? (
                    <>
                      <ChevronUp className="h-4 w-4" />
                      Hide details
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      Why this result?
                    </>
                  )}
                </button>

                {/* Expanded Rationale */}
                {expandedResults.has(result.id) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-4 rounded-lg bg-muted/20 border border-border/30 space-y-2"
                  >
                    {result.rationale.keyword && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-lg">🔍</span>
                        <span className="text-muted-foreground">
                          Contains exact keyword matches
                        </span>
                      </div>
                    )}
                    {result.rationale.semantic && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-lg">🧠</span>
                        <span className="text-muted-foreground">
                          High semantic similarity to query
                        </span>
                      </div>
                    )}
                    {result.rationale.recency && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-lg">📅</span>
                        <span className="text-muted-foreground">
                          Recently published content
                        </span>
                      </div>
                    )}
                    {result.rationale.reliability && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-lg">⭐</span>
                        <span className="text-muted-foreground">
                          High source reliability score
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
