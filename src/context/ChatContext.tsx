import React, {
  useState,
  useEffect,
  ReactNode,
  useCallback,
  useRef,
} from "react";
import { useSocket } from "./useSocket";
import {
  Contact,
  Message,
  MessageType,
  ConversationType,
  InitOrLoadSingleConversationDto,
  SendMessageDto,
  LoadConversationsDto,
  ApiResponse,
  PaginatedResponse,
} from "@/chat/types";
import { EventsEnum } from "./event-enum";
import { ChatContext } from "./ChatContextValue";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentUser } from "@/redux/features/auth/authSlice";

export const ChatProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const user = useAppSelector(useCurrentUser);
  const { socket, isConnected } = useSocket();
  const [conversations, setConversations] = useState<Contact[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [messagesPage, setMessagesPage] = useState(1);
  const [hasMoreMessages, setHasMoreMessages] = useState(false);

  // This represents the ID of the User/Shelter selected in the list (Target ID)
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);

  // This represents the actual UUID of the conversation instance (PrivateConversation ID)
  const [currentConversationUuid, setCurrentConversationUuid] = useState<
    string | null
  >(null);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastFilterTypeRef = useRef<string | undefined>(undefined);

  // Refs to track state for lookup within socket handlers without re-registering
  const conversationsRef = useRef<Contact[]>([]);
  const activeConversationIdRef = useRef<string | null>(null);

  useEffect(() => {
    conversationsRef.current = conversations;
  }, [conversations]);

  useEffect(() => {
    activeConversationIdRef.current = activeConversationId;
  }, [activeConversationId]);

  // Load list of conversations with search support
  const loadConversations = useCallback(
    (search?: string, type?: string) => {
      if (socket && isConnected) {
        // If type filter changed, reset current conversation selection and messages
        if (type !== lastFilterTypeRef.current) {
          setActiveConversationId(null);
          setMessages([]);
          setCurrentConversationUuid(null);
          lastFilterTypeRef.current = type;
        }

        setLoading(true);
        setError(null);
        const payload: LoadConversationsDto = {
          page: 1,
          limit: 20,
          search: search,
          type: type as ConversationType,
        };
        socket.emit(EventsEnum.CONVERSATION_LOAD_LIST, payload);
      }
    },
    [socket, isConnected]
  );

  // Load a specific conversation (by Target ID) - Initial Load
  const loadMessages = useCallback(
    (targetId: string) => {
      if (!socket || !isConnected) return;

      const contact = conversationsRef.current.find((c) => c.id === targetId);
      if (!contact) {
        console.warn("Contact not found in list, cannot load conversation");
        return;
      }

      setLoading(true);
      setError(null);
      setMessages([]); // Clear previous messages
      setMessagesPage(1); // Reset page
      setHasMoreMessages(false);
      setCurrentConversationUuid(null); // Reset current/active conversation UUID

      const payload: InitOrLoadSingleConversationDto = {
        id: targetId,
        type: contact.type as ConversationType,
        page: 1,
        limit: 30,
      };

      socket.emit(EventsEnum.CONVERSATION_LOAD, payload);
    },
    [socket, isConnected]
  );

  // Load MORE messages (Pagination)
  const loadMoreMessages = useCallback(() => {
    if (!socket || !isConnected || !activeConversationId || !hasMoreMessages)
      return;

    const contact = conversationsRef.current.find(
      (c) => c.id === activeConversationId
    );
    if (!contact) return;

    const nextPage = messagesPage + 1;

    const payload: InitOrLoadSingleConversationDto = {
      id: activeConversationId,
      type: contact.type as ConversationType,
      page: nextPage,
      limit: 30,
    };

    setMessagesPage(nextPage);

    socket.emit(EventsEnum.CONVERSATION_LOAD, payload);
  }, [
    socket,
    isConnected,
    activeConversationId,
    messagesPage,
    hasMoreMessages,
  ]);

  // Send a message
  const sendMessage = useCallback(
    (
      content: string,
      type: MessageType = MessageType.TEXT,
      fileId?: string
    ) => {
      if (!socket || !isConnected || !currentConversationUuid) {
        console.warn("Cannot send message: No active conversation UUID");
        return;
      }

      const payload: SendMessageDto = {
        conversationId: currentConversationUuid,
        content: content,
        type: type,
        fileId: fileId,
      };

      socket.emit(EventsEnum.MESSAGE_SEND, payload);
    },
    [socket, isConnected, currentConversationUuid]
  );

  // Mark messages as read
  const markAsRead = useCallback(
    (messageIds: string[]) => {
      if (socket && isConnected && messageIds.length > 0) {
        socket.emit(EventsEnum.MESSAGE_MARK_READ, { messageIds });
      }
    },
    [socket, isConnected]
  );

  // Effect to register socket listeners and perform initial load
  useEffect(() => {
    if (socket && isConnected) {
      console.log("Registering chat listeners...");

      const handleListResponse = (response: PaginatedResponse<Contact>) => {
        if (response?.data) {
          setConversations(response.data);
        } else if (Array.isArray(response)) {
          setConversations(response);
        }
        setLoading(false);
      };

      const handleConversationResponse = (response: any) => {
        const outerData = response?.data;
        const innerData = outerData?.data;
        const data = Array.isArray(innerData) ? innerData[0] : innerData;

        if (data && data.conversationId) {
          setCurrentConversationUuid(data.conversationId);
          const newMessages = data.messages || [];

          setMessages((prev) => {
            if (prev.length === 0) return newMessages;
            const combined = [...newMessages, ...prev];
            const unique = Array.from(
              new Map(combined.map((m) => [m.id, m])).values()
            );
            unique.sort(
              (a, b) =>
                new Date(a.createdAt).getTime() -
                new Date(b.createdAt).getTime()
            );
            return unique;
          });

          setHasMoreMessages(newMessages.length === 30);
        }
        setLoading(false);
      };

      const handleNewMessage = (response: ApiResponse<Message> | Message) => {
        const msg =
          (response as ApiResponse<Message>).data || (response as Message);
        if (!msg) return;

        setMessages((prev) => {
          if (prev.find((m) => m.id === msg.id)) return prev;
          return [...prev, msg];
        });

        // Update conversation list
        setConversations((prev) => {
          return prev.map((c) => {
            // Use ref for activeConversationId to avoid effect closure stale state
            const currentActiveId = activeConversationIdRef.current;
            if (
              msg.sender.id === c.id ||
              (msg.isMine && currentActiveId === c.id)
            ) {
              return {
                ...c,
                lastMessage: msg.content,
                lastMessageAt: msg.createdAt,
              };
            }
            return c;
          });
        });
      };

      const handleStatusUpdate = (response: any) => {
        const data = response?.data;
        if (!data) return;
        const { messageId, status } = data;
        if (status === "SEEN") {
          setMessages((prev) =>
            prev.map((m) => (m.id === messageId ? { ...m, isRead: true } : m))
          );
        }
      };

      const handleError = (err: any) => {
        console.error("Socket error:", err);
        setError(
          typeof err === "string" ? err : err?.message || "An error occurred"
        );
        setLoading(false);
      };

      socket.on(EventsEnum.CONVERSATION_LIST_RESPONSE, handleListResponse);
      socket.on(EventsEnum.CONVERSATION_RESPONSE, handleConversationResponse);
      socket.on(EventsEnum.MESSAGE_NEW, handleNewMessage);
      socket.on(EventsEnum.MESSAGE_STATUS_UPDATE, handleStatusUpdate);
      socket.on(EventsEnum.ERROR, handleError);

      // Perform initial load as soon as connected and listeners are ready
      if (user?.id) {
        console.log("Performing initial conversation load for user:", user.id);
        loadConversations();
      }

      return () => {
        console.log("Unregistering chat listeners...");
        socket.off(EventsEnum.CONVERSATION_LIST_RESPONSE, handleListResponse);
        socket.off(
          EventsEnum.CONVERSATION_RESPONSE,
          handleConversationResponse
        );
        socket.off(EventsEnum.MESSAGE_NEW, handleNewMessage);
        socket.off(EventsEnum.MESSAGE_STATUS_UPDATE, handleStatusUpdate);
        socket.off(EventsEnum.ERROR, handleError);
      };
    }
  }, [socket, isConnected, loadConversations, user?.id]);

  // Effect to load messages when active conversation changes
  useEffect(() => {
    if (activeConversationId) {
      loadMessages(activeConversationId);
      setIsMobileMenuOpen(false);
    } else {
      setMessages([]);
      setCurrentConversationUuid(null);
    }
  }, [activeConversationId, loadMessages]);

  // Automatically mark unread messages as read
  useEffect(() => {
    const unreadIds = messages
      .filter((m) => !m.isMine && !m.isRead)
      .map((m) => m.id);

    if (unreadIds.length > 0) {
      markAsRead(unreadIds);
    }
  }, [messages, markAsRead]);

  return (
    <ChatContext.Provider
      value={{
        conversations,
        messages,
        loading,
        error,
        activeConversationId,
        setActiveConversationId,
        loadConversations,
        loadMessages,
        loadMoreMessages,
        hasMoreMessages,
        sendMessage,
        markAsRead,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
