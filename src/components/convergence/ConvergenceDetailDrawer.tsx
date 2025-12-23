import { motion } from "framer-motion";
import { X, Network, Clock, FileText, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConvergenceHit } from "./ConvergenceDashboard";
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
import { useState } from "react";

interface ConvergenceDetailDrawerProps {
  hit: ConvergenceHit;
  onClose: () => void;
  onStatusChange: (hitId: string, status: ConvergenceHit["status"]) => void;
}

export default function ConvergenceDetailDrawer({
  hit,
  onClose,
  onStatusChange
}: ConvergenceDetailDrawerProps) {
  const [confirmAction, setConfirmAction] = useState<{
    type: ConvergenceHit["status"];
    open: boolean;
  }>({ type: "new", open: false });

  const handleAction = (status: ConvergenceHit["status"]) => {
    setConfirmAction({ type: status, open: true });
  };

  const confirmStatusChange = () => {
    onStatusChange(hit.id, confirmAction.type);
    setConfirmAction({ type: "new", open: false });
  };

  const handleGraphView = () => {
    console.log("Open in Graph View:", hit.id);
  };

  const handleTimelineView = () => {
    console.log("Open in Timeline View:", hit.id);
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-[600px] glass-panel border-l border-border/50 z-50 overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 glass-panel border-b border-border/50 p-6 z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-extrabold mb-1">Convergence Details</h2>
              <p className="text-sm mono text-muted-foreground">{hit.id}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted/50 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-muted/20 border border-border/30">
              <div className="text-2xl font-bold mono">
                {hit.score.toFixed(2)}
              </div>
              <div className="text-xs text-muted-foreground">Score</div>
            </div>
            <div className="p-3 rounded-lg bg-muted/20 border border-border/30">
              <div className="text-2xl font-bold mono">
                {hit.sourceCount}
              </div>
              <div className="text-xs text-muted-foreground">Sources</div>
            </div>
            <div className="p-3 rounded-lg bg-muted/20 border border-border/30">
              <div className="text-2xl font-bold mono">
                {hit.window}
              </div>
              <div className="text-xs text-muted-foreground">Window</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Rationale */}
          <section>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-primary" />
              Analysis Rationale
            </h3>
            <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
              <p className="text-sm leading-relaxed">
                {hit.rationale}
              </p>
            </div>
          </section>

          {/* Primary Entities */}
          <section>
            <h3 className="text-lg font-bold mb-3">Primary Entities</h3>
            <div className="flex flex-wrap gap-2">
              {hit.primaryEntities.map((entity, idx) => (
                <Badge
                  key={idx}
                  className="px-3 py-1.5 text-sm bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 cursor-pointer transition-colors"
                >
                  {entity}
                </Badge>
              ))}
            </div>
          </section>

          {/* Entity Graph Preview */}
          <section>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Network className="h-5 w-5 text-secondary" />
              Entity Graph
            </h3>
            <div className="p-4 rounded-lg bg-muted/20 border border-border/30 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Nodes:</span>
                <span className="mono font-semibold">{hit.entityGraph.nodes}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Edges:</span>
                <span className="mono font-semibold">{hit.entityGraph.edges}</span>
              </div>
              <Button
                onClick={handleGraphView}
                variant="outline"
                className="w-full border-secondary/30 text-secondary hover:bg-secondary/10"
              >
                Open in Graph View
              </Button>
            </div>
          </section>

          {/* Timeline */}
          <section>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              Temporal Distribution
            </h3>
            <Button
              onClick={handleTimelineView}
              variant="outline"
              className="w-full border-accent/30 text-accent hover:bg-accent/10"
            >
              Open Window in Timeline
            </Button>
          </section>

          {/* Supporting Documents */}
          <section>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Supporting Documents ({hit.documents.length})
            </h3>
            <div className="space-y-3">
              {hit.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-lg glass-panel border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <h4 className="font-semibold mb-1">{doc.title}</h4>
                  <p className="text-xs mono text-muted-foreground mb-3">{doc.source}</p>
                  
                  <div className="space-y-2">
                    {doc.citations.map((citation, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded bg-muted/20 border-l-2 border-primary"
                      >
                        <p className="text-sm italic mb-1">"{citation.passage}"</p>
                        <p className="text-xs mono text-muted-foreground">
                          Page {citation.page}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Action Toolbar */}
        <div className="sticky bottom-0 glass-panel border-t border-border/50 p-6">
          <div className="grid grid-cols-3 gap-3">
            <Button
              onClick={() => handleAction("triage")}
              variant="outline"
              className="border-accent/30 text-accent hover:bg-accent/10"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Triage
            </Button>
            <Button
              onClick={() => handleAction("confirmed")}
              variant="outline"
              className="border-green-500/30 text-green-400 hover:bg-green-500/10"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Confirm
            </Button>
            <Button
              onClick={() => handleAction("dismissed")}
              variant="outline"
              className="border-muted text-muted-foreground hover:bg-muted/20"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Dismiss
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Confirmation Dialog */}
      <AlertDialog open={confirmAction.open} onOpenChange={(open) => setConfirmAction({ ...confirmAction, open })}>
        <AlertDialogContent className="glass-panel border-border/50">
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Action</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to mark this convergence hit as{" "}
              <span className="font-semibold capitalize">{confirmAction.type}</span>?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmStatusChange} className="bg-primary hover:bg-primary/90 text-background">
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
