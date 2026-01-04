import React, { useEffect, useState, useRef, useLayoutEffect } from "react";
import { Send, Paperclip, Menu, FileText, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";
import { format } from "date-fns";
import { useChat } from "@/context/useChat";
import { MessageType } from "@/chat/types";
import { useUploadFilesMutation } from "@/redux/features/upload/uploadApi";

const ChatWindow: React.FC = () => {
  const {
    activeConversationId,
    messages,
    conversations,
    sendMessage,
    loadMoreMessages,
    hasMoreMessages,
    loading,
    setIsMobileMenuOpen,
  } = useChat();

  const [uploadFiles, { isLoading: isUploading }] = useUploadFilesMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null); // Ref for scrolling container
  const [isAtBottom, setIsAtBottom] = useState(true); // Track if user is at bottom

  const activeContact = conversations.find(
    (c) => c.id === activeConversationId
  );

  // Scroll Management
  const [prevScrollHeight, setPrevScrollHeight] = useState(0);

  // Layout Effect to maintain scroll position when messages are prepended
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (container) {
      const currentScrollHeight = container.scrollHeight;
      if (currentScrollHeight > prevScrollHeight && prevScrollHeight > 0) {
        if (container.scrollTop < 50) { // arbitrary threshold for "near top"
          container.scrollTop = currentScrollHeight - prevScrollHeight;
        }
      }
      setPrevScrollHeight(currentScrollHeight);
    }
  }, [messages, prevScrollHeight]);

  // Auto-scroll to bottom on new message IF user was at bottom
  useEffect(() => {
    if (isAtBottom && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isAtBottom]);

  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;

    // Check if at bottom
    const { scrollTop, scrollHeight, clientHeight } = container;
    const atBottom = scrollHeight - scrollTop - clientHeight < 50;
    setIsAtBottom(atBottom);

    // Check if at top for infinite scroll
    if (scrollTop === 0 && hasMoreMessages && !loading) {
      setPrevScrollHeight(scrollHeight);
      loadMoreMessages();
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText, MessageType.TEXT);
    setInputText("");
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const activeContactId = activeConversationId;

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    // Use the first file for single upload
    formData.append("files", files[0]);

    try {
      const response = await uploadFiles(formData).unwrap();
      if (response.success && response.data.files.length > 0) {
        const fileData = response.data.files[0];
        let msgType = MessageType.FILE;
        if (fileData.mimeType.startsWith('image/')) msgType = MessageType.IMAGE;
        if (fileData.mimeType.startsWith('video/')) msgType = MessageType.VIDEO;
        if (fileData.mimeType.startsWith('audio/')) msgType = MessageType.AUDIO;

        const description = msgType === MessageType.IMAGE ? "Sent an image" :
          msgType === MessageType.VIDEO ? "Sent a video" :
            msgType === MessageType.AUDIO ? "Sent an audio" : "Sent a file";

        sendMessage(description, msgType, fileData.id);
      }
    } catch (error) {
      console.error("File upload failed:", error);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (!activeContactId) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 h-full text-gray-400 relative">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden absolute top-4 right-4 p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
        >
          <Menu size={24} />
        </button>
        Select a conversation to start chatting
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white h-full relative">
      {/* Header */}
      {activeContact && (
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm z-10 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <img
              src={activeContact.avatarUrl || "https://via.placeholder.com/40"}
              alt={activeContact.name}
              className="w-11 h-11 rounded-full object-cover shrink-0 border border-gray-100"
            />
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-gray-900 truncate">
                  {activeContact.name}
                </h2>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0",
                    activeContact.type === "VET" && "bg-blue-100 text-blue-700",
                    activeContact.type === "DRIVER" && "bg-amber-100 text-amber-700",
                    activeContact.type === "SHELTER" && "bg-emerald-100 text-emerald-700",
                    activeContact.type === "USER" && "bg-gray-100 text-gray-700"
                  )}
                >
                  {activeContact.type}
                </span>
              </div>
              <span
                className={`text-xs ${activeContact.isActive ? "text-green-500" : "text-gray-400"
                  }`}
              >
                {activeContact.isActive ? "Online" : "Offline"}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      )}

      {/* Messages */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-6 py-5 space-y-6 bg-white scroll-smooth"
      >
        {loading && hasMoreMessages && (
          <div className="text-center py-2">
            <Loader2 className="animate-spin h-4 w-4 text-gray-400 mx-auto" />
          </div>
        )}

        {messages.map((msg, index) => {
          const isMe = msg.isMine;
          return (
            <div
              key={msg.id || index}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={cn(
                  "max-w-[80%] lg:max-w-[70%] group",
                  isMe ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 shadow-sm",
                    isMe
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-gray-100 text-gray-800 rounded-tl-none"
                  )}
                >
                  {/* Image/File Rendering */}
                  {msg.type === MessageType.IMAGE && msg.fileUrl && (
                    <div className="mb-2 -mx-1 -mt-1 group">
                      <img
                        src={msg.fileUrl}
                        alt="attachment"
                        className="rounded-lg max-h-60 w-full object-cover cursor-pointer hover:brightness-90 transition-all shadow-sm"
                        onClick={() => window.open(msg.fileUrl!, '_blank')}
                      />
                    </div>
                  )}

                  {msg.type === MessageType.FILE && msg.fileUrl && (
                    <a
                      href={msg.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg mb-2 transition-colors",
                        isMe ? "bg-white/20 hover:bg-white/30" : "bg-white hover:bg-gray-50 border border-gray-200"
                      )}
                    >
                      <div className={cn("p-2 rounded-lg", isMe ? "bg-white/20" : "bg-blue-50")}>
                        <FileText size={20} className={isMe ? "text-white" : "text-blue-500"} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-medium truncate">Document</p>
                        <p className={cn("text-[10px] opacity-70", isMe ? "text-white" : "text-gray-500")}>
                          {msg.file?.mimeType?.split('/').pop() || "File"}
                        </p>
                      </div>
                    </a>
                  )}

                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>

                  <div
                    className={cn(
                      "flex items-center gap-1.5 mt-1.5 text-[10px]",
                      isMe ? "text-blue-100 justify-end" : "text-gray-400"
                    )}
                  >
                    <span>{msg.createdAt && format(new Date(msg.createdAt), "p")}</span>
                    {isMe && (
                      <span className="font-medium">
                        {msg.isRead ? " - Seen" : " - Sent"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-6 py-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*,application/pdf,video/*"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-all shrink-0"
            title="Attach a file"
          >
            {isUploading ? <Loader2 className="animate-spin h-5 w-5" /> : <Paperclip size={20} />}
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Write a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              className="w-full px-5 py-3 text-sm border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50 transition-all placeholder:text-gray-400"
            />
          </div>
          <button
            onClick={handleSend}
            className="w-12 h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-200 transition-all transform active:scale-95"
            disabled={!inputText.trim() || isUploading}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
