import React from "react";
import { X } from "lucide-react";
import { ChatProvider } from "@/context/ChatContext";
import ConversationList from "@/chat/ConversationList";
import ChatWindow from "@/chat/ChatWindow";
import { useChat } from "@/context/useChat";
import { cn } from "@/lib/utils";

interface ChatLayoutProps {
  containerHeight?: string; // e.g., "h-[90vh]" or "h-[85vh]"
}

const ChatLayoutContent: React.FC<ChatLayoutProps> = ({
  containerHeight = "h-screen lg:h-[90vh]",
}) => {
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useChat();

  return (
    <div
      className={cn("bg-gray-50 flex justify-center w-full", containerHeight)}
    >
      <div className="flex w-full bg-white rounded-lg shadow-sm h-full overflow-hidden relative">
        {/* Backdrop for mobile drawer */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar (Drawer on mobile) */}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-[300px] bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 transform lg:relative lg:translate-x-0 lg:z-0 lg:block",
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          )}
        >
          {/* Mobile Close Button */}
          <div className="lg:hidden px-4 pt-4 pb-3 flex justify-between items-center border-b">
            <h2 className="text-base font-semibold text-gray-900">Chat</h2>
            <button
              className="text-gray-500 hover:text-gray-700 p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <ConversationList />
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white overflow-hidden min-w-0">
          <ChatWindow />
        </div>
      </div>
    </div>
  );
};

const ChatLayout: React.FC<ChatLayoutProps> = (props) => {
  return (
    <ChatProvider>
      <ChatLayoutContent {...props} />
    </ChatProvider>
  );
};

export default ChatLayout;
