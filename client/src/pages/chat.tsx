import { useState } from "react";
import { useParams } from "wouter";
import Sidebar from "@/components/chat/sidebar";
import ChatArea from "@/components/chat/chat-area";
import { useChatSessions } from "@/hooks/use-chat";

export default function ChatPage() {
  const { sessionId } = useParams();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const { sessions, isLoading } = useChatSessions();

  const currentSession = sessions?.find(session => session.id === sessionId);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar 
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded(!sidebarExpanded)}
        sessions={sessions || []}
        currentSessionId={sessionId}
        isLoading={isLoading}
      />
      <ChatArea 
        session={currentSession}
        sidebarExpanded={sidebarExpanded}
        onToggleSidebar={() => setSidebarExpanded(!sidebarExpanded)}
      />
    </div>
  );
}
