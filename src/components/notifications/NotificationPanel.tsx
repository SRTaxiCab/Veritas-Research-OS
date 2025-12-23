import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NotificationPanelProps {
  onClose: () => void;
}

const mockNotifications = [
  {
    id: "1",
    type: "convergence",
    title: "New Convergence Hit Detected",
    message: "High-confidence signal detected across 5 sources in 12-hour window",
    timestamp: "2 minutes ago",
    read: false,
    link: "/convergence/hit-1"
  },
  {
    id: "2",
    type: "convergence",
    title: "Entity Relationship Update",
    message: "New connection identified between Entity A and Entity B",
    timestamp: "1 hour ago",
    read: false,
    link: "/convergence/hit-2"
  },
  {
    id: "3",
    type: "alert",
    title: "Rule Threshold Exceeded",
    message: "Monitoring rule 'Cross-source verification' triggered",
    timestamp: "3 hours ago",
    read: false,
    link: "/convergence/rules"
  }
];

export default function NotificationPanel({ onClose }: NotificationPanelProps) {
  const handleNotificationClick = (link: string) => {
    console.log("Navigate to:", link);
    onClose();
  };

  const handleMarkAllRead = () => {
    console.log("Mark all as read");
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/40 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      </AnimatePresence>

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ duration: 0.2 }}
        className="absolute top-12 right-0 w-96 glass-panel border border-border/50 rounded-lg shadow-2xl z-50 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <h3 className="font-bold text-lg">Notifications</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted/50 rounded transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="max-h-[500px] overflow-y-auto">
          {mockNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleNotificationClick(notification.link)}
              className={`p-4 border-l-2 cursor-pointer transition-colors hover:bg-muted/30 ${
                notification.type === "convergence"
                  ? "border-l-primary bg-primary/5"
                  : "border-l-accent bg-accent/5"
              } ${!notification.read ? "bg-opacity-100" : "bg-opacity-50"}`}
            >
              <div className="flex items-start justify-between mb-1">
                <h4 className="font-semibold text-sm">{notification.title}</h4>
                {!notification.read && (
                  <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0 ml-2 mt-1" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {notification.message}
              </p>
              <p className="text-xs mono text-muted-foreground">
                {notification.timestamp}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-border/50 bg-muted/20">
          <button
            onClick={handleMarkAllRead}
            className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Mark all as read
          </button>
        </div>
      </motion.div>
    </>
  );
}
