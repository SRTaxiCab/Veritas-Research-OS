import { Quote } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface CitationPopoverProps {
  passage: string;
  source: string;
  page: number;
}

export default function CitationPopover({ passage, source, page }: CitationPopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-colors text-xs font-medium">
          <Quote className="h-3 w-3" />
          Citation
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 glass-panel border-primary/30">
        <div className="space-y-3">
          <p className="text-sm italic leading-relaxed border-l-2 border-primary pl-3">
            "{passage}"
          </p>
          <div className="space-y-1">
            <p className="text-xs font-semibold">{source}</p>
            <p className="text-xs mono text-muted-foreground">Page {page}</p>
          </div>
          <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
            Open in Reader →
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
