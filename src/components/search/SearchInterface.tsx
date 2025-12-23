import { useState } from "react";
import { Search, X, Calendar, Tag, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchModeToggle from "./SearchModeToggle";
import SearchResults from "./SearchResults";
import SaveQueryDialog from "./SaveQueryDialog";

type SearchMode = "keyword" | "semantic" | "hybrid";

interface FilterChip {
  id: string;
  type: "date" | "source" | "tag" | "entity";
  label: string;
  value: string;
}

export default function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState<SearchMode>("hybrid");
  const [filters, setFilters] = useState<FilterChip[]>([]);
  const [isSearched, setIsSearched] = useState(false);
  const [saveQueryOpen, setSaveQueryOpen] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearched(true);
    }
  };

  const removeFilter = (id: string) => {
    setFilters(filters.filter(f => f.id !== id));
  };

  const addFilter = (filter: FilterChip) => {
    setFilters([...filters, filter]);
  };

  return (
    <div className="space-y-8">
      {/* Search Controls */}
      <div className="glass-panel border border-border/50 rounded-lg p-6 space-y-6">
        {/* Mode Toggle */}
        <div className="flex items-center justify-between">
          <SearchModeToggle mode={searchMode} onModeChange={setSearchMode} />
          
          <Button
            onClick={() => setSaveQueryOpen(true)}
            variant="outline"
            className="border-primary/30 text-primary hover:bg-primary/10"
          >
            Save Query
          </Button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Enter search query..."
            className="pl-12 h-14 text-lg glass-panel border-border/50 focus:glow-border"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground font-medium mr-2">Filters:</span>
          
          <button
            onClick={() => addFilter({
              id: Date.now().toString(),
              type: "date",
              label: "Last 7 days",
              value: "7d"
            })}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm"
          >
            <Calendar className="h-3.5 w-3.5" />
            Date Range
          </button>

          <button
            onClick={() => addFilter({
              id: Date.now().toString(),
              type: "source",
              label: "News Articles",
              value: "news"
            })}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm"
          >
            <FileText className="h-3.5 w-3.5" />
            Source Type
          </button>

          <button
            onClick={() => addFilter({
              id: Date.now().toString(),
              type: "tag",
              label: "Technology",
              value: "tech"
            })}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm"
          >
            <Tag className="h-3.5 w-3.5" />
            Tags
          </button>

          <button
            onClick={() => addFilter({
              id: Date.now().toString(),
              type: "entity",
              label: "Person A",
              value: "person-a"
            })}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm"
          >
            <Users className="h-3.5 w-3.5" />
            Entities
          </button>
        </div>

        {/* Active Filters */}
        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <div
                key={filter.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-sm"
              >
                <span>{filter.label}</span>
                <button
                  onClick={() => removeFilter(filter.id)}
                  className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-background"
          disabled={!searchQuery.trim()}
        >
          Search
        </Button>
      </div>

      {/* Search Results */}
      {isSearched && <SearchResults searchMode={searchMode} query={searchQuery} />}

      {/* Save Query Dialog */}
      <SaveQueryDialog 
        open={saveQueryOpen} 
        onOpenChange={setSaveQueryOpen}
        mode={searchMode}
        query={searchQuery}
        filters={filters}
      />
    </div>
  );
}
