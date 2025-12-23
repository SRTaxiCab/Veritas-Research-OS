import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell } from "lucide-react";
import { useState } from "react";
import SearchInterface from "@/components/search/SearchInterface";
import ConvergenceDashboard from "@/components/convergence/ConvergenceDashboard";
import NotificationPanel from "@/components/notifications/NotificationPanel";

export default function ProjectDashboard() {
  const [activeTab, setActiveTab] = useState("search");
  const [notificationsPanelOpen, setNotificationsPanelOpen] = useState(false);
  const [unreadCount] = useState(3);

  return (
    <div className="min-h-screen noise-texture">
      {/* Header */}
      <header className="border-b border-border/50 glass-panel sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Veritas Research OS
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Intelligence-grade analysis platform
            </p>
          </div>
          
          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsPanelOpen(!notificationsPanelOpen)}
              className="relative p-2 rounded-lg hover:bg-accent/10 transition-colors"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-background text-xs font-bold flex items-center justify-center pulse-glow">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {notificationsPanelOpen && (
              <NotificationPanel onClose={() => setNotificationsPanelOpen(false)} />
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="glass-panel border border-border/50 p-1 h-auto mb-8">
            <TabsTrigger 
              value="search" 
              className="data-[state=active]:glow-border data-[state=active]:bg-primary/10 px-6 py-3 text-base font-semibold"
            >
              Search
            </TabsTrigger>
            <TabsTrigger 
              value="convergence" 
              className="data-[state=active]:glow-border data-[state=active]:bg-primary/10 px-6 py-3 text-base font-semibold"
            >
              Convergence
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="mt-0">
            <SearchInterface />
          </TabsContent>

          <TabsContent value="convergence" className="mt-0">
            <ConvergenceDashboard />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
