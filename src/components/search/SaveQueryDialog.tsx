import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SearchMode = "keyword" | "semantic" | "hybrid";

interface FilterChip {
  id: string;
  type: "date" | "source" | "tag" | "entity";
  label: string;
  value: string;
}

interface SaveQueryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: SearchMode;
  query: string;
  filters: FilterChip[];
}

export default function SaveQueryDialog({
  open,
  onOpenChange,
  mode,
  query,
  filters
}: SaveQueryDialogProps) {
  const [queryName, setQueryName] = useState("");

  const handleSave = () => {
    console.log("Saving query:", { queryName, mode, query, filters });
    setQueryName("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-panel border-border/50">
        <DialogHeader>
          <DialogTitle className="text-xl">Save Search Query</DialogTitle>
          <DialogDescription>
            Save this search configuration for future use
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="query-name">Query Name</Label>
            <Input
              id="query-name"
              value={queryName}
              onChange={(e) => setQueryName(e.target.value)}
              placeholder="e.g., Intelligence Monitoring Search"
              className="glass-panel border-border/50"
            />
          </div>

          <div className="space-y-2">
            <Label>Search Configuration</Label>
            <div className="p-4 rounded-lg bg-muted/20 border border-border/30 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mode:</span>
                <span className="mono font-medium capitalize">{mode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Query:</span>
                <span className="mono font-medium truncate max-w-[200px]">
                  {query || "(empty)"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Filters:</span>
                <span className="mono font-medium">{filters.length}</span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!queryName.trim()}
            className="bg-primary hover:bg-primary/90 text-background"
          >
            Save Query
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
