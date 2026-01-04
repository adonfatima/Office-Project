import { createContext } from "react";
import { Contact, Message, MessageType } from "@/chat/types";

export interface ChatContextType {
  conversations: Contact[];
  messages: Message[];
  loading: boolean;
  error: string | null;
  // This is the Selected Contact ID (User ID or Shelter ID) from the sidebar
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  loadConversations: (search?: string, type?: string) => void;
  loadMessages: (contactId: string) => void;
  loadMoreMessages: () => void;
  hasMoreMessages: boolean;
  sendMessage: (content: string, type?: MessageType, fileId?: string) => void;
  markAsRead: (messageIds: string[]) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

export const ChatContext = createContext<ChatContextType | undefined>(
  undefined
);
