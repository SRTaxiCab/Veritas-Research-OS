import { useState } from "react";
import { ArrowLeft, Plus, Edit2, Trash2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface RulesManagerProps {
  onClose: () => void;
}

interface ConvergenceRule {
  id: string;
  name: string;
  window: number; // hours
  minSources: number;
  minEvidence: number;
  minScore: number;
  entityFilters: string[];
  relationshipFilters: string[];
  active: boolean;
}

const mockRules: ConvergenceRule[] = [
  {
    id: "rule-1",
    name: "High-Confidence Multi-Source Alert",
    window: 12,
    minSources: 5,
    minEvidence: 10,
    minScore: 0.85,
    entityFilters: ["Entity Alpha", "Entity Beta"],
    relationshipFilters: ["direct", "indirect"],
    active: true
  },
  {
    id: "rule-2",
    name: "Rapid Response Detector",
    window: 6,
    minSources: 3,
    minEvidence: 5,
    minScore: 0.75,
    entityFilters: [],
    relationshipFilters: ["direct"],
    active: true
  }
];

export default function RulesManager({ onClose }: RulesManagerProps) {
  const [rules, setRules] = useState<ConvergenceRule[]>(mockRules);
  const [editingRule, setEditingRule] = useState<ConvergenceRule | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [ruleToDelete, setRuleToDelete] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<string | null>(null);

  const handleCreateRule = () => {
    setEditingRule({
      id: `rule-${Date.now()}`,
      name: "",
      window: 12,
      minSources: 3,
      minEvidence: 5,
      minScore: 0.7,
      entityFilters: [],
      relationshipFilters: [],
      active: true
    });
    setCreateDialogOpen(true);
  };

  const handleEditRule = (rule: ConvergenceRule) => {
    setEditingRule(rule);
    setCreateDialogOpen(true);
  };

  const handleSaveRule = () => {
    if (!editingRule) return;
    
    const existingIndex = rules.findIndex(r => r.id === editingRule.id);
    if (existingIndex >= 0) {
      const newRules = [...rules];
      newRules[existingIndex] = editingRule;
      setRules(newRules);
    } else {
      setRules([...rules, editingRule]);
    }
    
    setCreateDialogOpen(false);
    setEditingRule(null);
  };

  const handleDeleteRule = (id: string) => {
    setRuleToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (ruleToDelete) {
      setRules(rules.filter(r => r.id !== ruleToDelete));
      setRuleToDelete(null);
    }
    setDeleteConfirmOpen(false);
  };

  const handleTestRule = (rule: ConvergenceRule) => {
    console.log("Testing rule:", rule);
    setTestResults(`Dry run completed for "${rule.name}"\n\nPotential hits in last 7 days: 3\n- Match at 2024-01-14 15:30 (Score: 0.89)\n- Match at 2024-01-13 08:15 (Score: 0.82)\n- Match at 2024-01-12 22:45 (Score: 0.76)`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            onClick={onClose}
            variant="ghost"
            className="p-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-extrabold">Convergence Rules</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Define and manage detection rules
            </p>
          </div>
        </div>
        
        <Button
          onClick={handleCreateRule}
          className="bg-primary hover:bg-primary/90 text-background"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Rule
        </Button>
      </div>

      {/* Rules Table */}
      <div className="glass-panel border border-border/50 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="font-bold">Rule Name</TableHead>
              <TableHead className="font-bold">Window</TableHead>
              <TableHead className="font-bold">Thresholds</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="font-bold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((rule) => (
              <TableRow key={rule.id} className="border-border/50">
                <TableCell className="font-semibold">{rule.name}</TableCell>
                <TableCell className="mono">{rule.window}h</TableCell>
                <TableCell className="text-sm">
                  <div className="space-y-1">
                    <div className="mono">Sources: {rule.minSources}+</div>
                    <div className="mono">Evidence: {rule.minEvidence}+</div>
                    <div className="mono">Score: {rule.minScore}+</div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold ${
                    rule.active ? "bg-green-500/20 text-green-400" : "bg-muted/20 text-muted-foreground"
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${rule.active ? "bg-green-400" : "bg-muted-foreground"}`} />
                    {rule.active ? "Active" : "Inactive"}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      onClick={() => handleTestRule(rule)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => handleEditRule(rule)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => handleDeleteRule(rule.id)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Test Results */}
      {testResults && (
        <div className="glass-panel border border-border/50 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-3">Test Results</h3>
          <pre className="text-sm mono bg-muted/20 p-4 rounded-lg border border-border/30 whitespace-pre-wrap">
            {testResults}
          </pre>
          <Button
            onClick={() => setTestResults(null)}
            variant="outline"
            className="mt-4"
          >
            Close Results
          </Button>
        </div>
      )}

      {/* Create/Edit Rule Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="glass-panel border-border/50 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {editingRule?.name ? "Edit Rule" : "Create New Rule"}
            </DialogTitle>
            <DialogDescription>
              Define convergence detection parameters
            </DialogDescription>
          </DialogHeader>

          {editingRule && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="rule-name">Rule Name</Label>
                <Input
                  id="rule-name"
                  value={editingRule.name}
                  onChange={(e) => setEditingRule({ ...editingRule, name: e.target.value })}
                  placeholder="e.g., High-Priority Alert"
                  className="glass-panel border-border/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="window">Time Window (hours)</Label>
                  <Input
                    id="window"
                    type="number"
                    value={editingRule.window}
                    onChange={(e) => setEditingRule({ ...editingRule, window: parseInt(e.target.value) })}
                    className="glass-panel border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-sources">Minimum Sources</Label>
                  <Input
                    id="min-sources"
                    type="number"
                    value={editingRule.minSources}
                    onChange={(e) => setEditingRule({ ...editingRule, minSources: parseInt(e.target.value) })}
                    className="glass-panel border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-evidence">Minimum Evidence Count</Label>
                  <Input
                    id="min-evidence"
                    type="number"
                    value={editingRule.minEvidence}
                    onChange={(e) => setEditingRule({ ...editingRule, minEvidence: parseInt(e.target.value) })}
                    className="glass-panel border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-score">Minimum Score (0-1)</Label>
                  <Input
                    id="min-score"
                    type="number"
                    step="0.01"
                    min="0"
                    max="1"
                    value={editingRule.minScore}
                    onChange={(e) => setEditingRule({ ...editingRule, minScore: parseFloat(e.target.value) })}
                    className="glass-panel border-border/50"
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setCreateDialogOpen(false);
                setEditingRule(null);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveRule}
              disabled={!editingRule?.name}
              className="bg-primary hover:bg-primary/90 text-background"
            >
              Save Rule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <AlertDialogContent className="glass-panel border-border/50">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Rule</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this convergence rule? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
