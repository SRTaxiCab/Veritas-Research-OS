import { useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ConvergenceHit } from "./ConvergenceDashboard";

interface ConvergenceTableProps {
  hits: ConvergenceHit[];
  onSelectHit: (hit: ConvergenceHit) => void;
}

type SortField = "created" | "score" | "sourceCount" | "status";
type SortDirection = "asc" | "desc";

function getScoreColor(score: number): string {
  if (score >= 0.9) return "text-green-400 bg-green-400/10";
  if (score >= 0.7) return "text-yellow-400 bg-yellow-400/10";
  return "text-red-400 bg-red-400/10";
}

function getStatusColor(status: ConvergenceHit["status"]): string {
  switch (status) {
    case "new":
      return "bg-primary/20 text-primary border-primary/40";
    case "triage":
      return "bg-accent/20 text-accent border-accent/40";
    case "confirmed":
      return "bg-green-500/20 text-green-400 border-green-500/40";
    case "dismissed":
      return "bg-muted/20 text-muted-foreground border-muted/40";
  }
}

export default function ConvergenceTable({ hits, onSelectHit }: ConvergenceTableProps) {
  const [sortField, setSortField] = useState<SortField>("created");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortedHits = [...hits].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case "created":
        comparison = new Date(a.created).getTime() - new Date(b.created).getTime();
        break;
      case "score":
        comparison = a.score - b.score;
        break;
      case "sourceCount":
        comparison = a.sourceCount - b.sourceCount;
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
    }
    
    return sortDirection === "asc" ? comparison : -comparison;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4 opacity-50" />;
    return sortDirection === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="glass-panel border border-border/50 rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50 hover:bg-transparent">
            <TableHead>
              <button
                onClick={() => handleSort("created")}
                className="flex items-center gap-2 hover:text-foreground transition-colors font-bold"
              >
                Created
                <SortIcon field="created" />
              </button>
            </TableHead>
            <TableHead>
              <button
                onClick={() => handleSort("score")}
                className="flex items-center gap-2 hover:text-foreground transition-colors font-bold"
              >
                Score
                <SortIcon field="score" />
              </button>
            </TableHead>
            <TableHead className="font-bold">Window</TableHead>
            <TableHead className="font-bold">Primary Entities</TableHead>
            <TableHead>
              <button
                onClick={() => handleSort("sourceCount")}
                className="flex items-center gap-2 hover:text-foreground transition-colors font-bold"
              >
                Sources
                <SortIcon field="sourceCount" />
              </button>
            </TableHead>
            <TableHead>
              <button
                onClick={() => handleSort("status")}
                className="flex items-center gap-2 hover:text-foreground transition-colors font-bold"
              >
                Status
                <SortIcon field="status" />
              </button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedHits.map((hit) => (
            <TableRow
              key={hit.id}
              onClick={() => onSelectHit(hit)}
              className="cursor-pointer hover:bg-primary/5 border-border/50 transition-colors"
            >
              <TableCell className="mono text-sm">
                {formatDate(hit.created)}
              </TableCell>
              <TableCell>
                <Badge className={`mono font-bold ${getScoreColor(hit.score)}`}>
                  {hit.score.toFixed(2)}
                </Badge>
              </TableCell>
              <TableCell className="mono text-sm">
                {hit.window}
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {hit.primaryEntities.slice(0, 2).map((entity, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-xs border-primary/30"
                    >
                      {entity}
                    </Badge>
                  ))}
                  {hit.primaryEntities.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{hit.primaryEntities.length - 2}
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell className="mono font-semibold">
                {hit.sourceCount}
              </TableCell>
              <TableCell>
                <Badge className={getStatusColor(hit.status)}>
                  {hit.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
