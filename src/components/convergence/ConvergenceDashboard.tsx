import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import ConvergenceTable from "./ConvergenceTable";
import ConvergenceDetailDrawer from "./ConvergenceDetailDrawer";
import RulesManager from "./RulesManager";

export interface ConvergenceHit {
  id: string;
  created: string;
  score: number;
  window: string;
  primaryEntities: string[];
  sourceCount: number;
  status: "new" | "triage" | "dismissed" | "confirmed";
  rationale: string;
  documents: Array<{
    id: string;
    title: string;
    source: string;
    citations: Array<{
      passage: string;
      page: number;
    }>;
  }>;
  entityGraph: {
    nodes: number;
    edges: number;
  };
}

const mockHits: ConvergenceHit[] = [
  {
    id: "conv-001",
    created: "2024-01-15T14:30:00Z",
    score: 0.92,
    window: "12h",
    primaryEntities: ["Entity Alpha", "Entity Beta", "Entity Gamma"],
    sourceCount: 7,
    status: "new",
    rationale: "High-confidence convergence detected across multiple independent sources within a 12-hour window. Cross-source verification reveals consistent reporting patterns with Entity Alpha appearing in 5 distinct contexts, each corroborated by Entity Beta references. Temporal clustering suggests coordinated information release.",
    documents: [
      {
        id: "doc-1",
        title: "Intelligence Report Q1-2024",
        source: "Classified Source A",
        citations: [
          { passage: "Entity Alpha demonstrated significant activity in the specified timeframe, with multiple corroborating sources.", page: 15 },
          { passage: "Cross-reference analysis confirms the relationship between Entity Alpha and Entity Beta.", page: 23 }
        ]
      },
      {
        id: "doc-2",
        title: "Field Analysis Summary",
        source: "Field Operations Unit",
        citations: [
          { passage: "Entity Gamma's involvement was confirmed through independent verification channels.", page: 8 }
        ]
      }
    ],
    entityGraph: {
      nodes: 8,
      edges: 12
    }
  },
  {
    id: "conv-002",
    created: "2024-01-15T10:15:00Z",
    score: 0.85,
    window: "24h",
    primaryEntities: ["Entity Delta", "Entity Epsilon"],
    sourceCount: 5,
    status: "triage",
    rationale: "Moderate-confidence signal detected across 5 sources in 24-hour period. Entity Delta shows elevated activity patterns consistent with historical baseline shifts. Requires additional context verification.",
    documents: [
      {
        id: "doc-3",
        title: "Monitoring Dashboard Export",
        source: "Automated Monitoring System",
        citations: [
          { passage: "Anomalous pattern detected in Entity Delta communication channels.", page: 3 }
        ]
      }
    ],
    entityGraph: {
      nodes: 5,
      edges: 6
    }
  },
  {
    id: "conv-003",
    created: "2024-01-14T22:45:00Z",
    score: 0.78,
    window: "6h",
    primaryEntities: ["Entity Zeta"],
    sourceCount: 3,
    status: "confirmed",
    rationale: "Confirmed convergence event with Entity Zeta at center. Short temporal window indicates acute activity phase.",
    documents: [
      {
        id: "doc-4",
        title: "Real-time Alert Log",
        source: "Alert System",
        citations: [
          { passage: "Entity Zeta activity confirmed across multiple observation points.", page: 1 }
        ]
      }
    ],
    entityGraph: {
      nodes: 4,
      edges: 4
    }
  }
];

export default function ConvergenceDashboard() {
  const [selectedHit, setSelectedHit] = useState<ConvergenceHit | null>(null);
  const [showRulesManager, setShowRulesManager] = useState(false);
  const [hits, setHits] = useState<ConvergenceHit[]>(mockHits);

  const handleStatusChange = (hitId: string, newStatus: ConvergenceHit["status"]) => {
    setHits(hits.map(hit => 
      hit.id === hitId ? { ...hit, status: newStatus } : hit
    ));
    setSelectedHit(null);
  };

  if (showRulesManager) {
    return <RulesManager onClose={() => setShowRulesManager(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold">Convergence Detection</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Multi-signal alignment across entities, sources, and timelines
          </p>
        </div>
        
        <Button
          onClick={() => setShowRulesManager(true)}
          variant="outline"
          className="border-primary/30 text-primary hover:bg-primary/10"
        >
          <Settings className="h-4 w-4 mr-2" />
          Manage Rules
        </Button>
      </div>

      {/* Convergence Table */}
      <ConvergenceTable
        hits={hits}
        onSelectHit={setSelectedHit}
      />

      {/* Detail Drawer */}
      {selectedHit && (
        <ConvergenceDetailDrawer
          hit={selectedHit}
          onClose={() => setSelectedHit(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
