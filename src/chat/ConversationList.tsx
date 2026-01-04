import React, { useState, useEffect, useMemo } from "react";
import ConversationItem from "./ConversationItem";
import { useChat } from "@/context/useChat";
import { Search, Filter } from "lucide-react";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentUser } from "@/redux/features/auth/authSlice";

const ConversationList: React.FC = () => {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    loading,
    loadConversations,
  } = useChat();

  const user = useAppSelector(useCurrentUser);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("");

  const handleSelectConversation = (contactId: string) => {
    setActiveConversationId(contactId);
  };

  console.log(user, "user");
  console.log(conversations, "conversations");

  // Determine available filters based on user role
  const filterOptions = useMemo(() => {
    const role = user?.role?.toUpperCase();
    if (role === "VETERINARIAN") {
      return [
        { label: "All Contacts", value: "" },
        { label: "Shelters", value: "SHELTER" },
        { label: "Drivers", value: "DRIVER" },
      ];
    }
    if (role === "DRIVER") {
      return [
        { label: "All Contacts", value: "" },
        { label: "Shelters", value: "SHELTER" },
        { label: "Vets", value: "VET" },
      ];
    }
    // For Shelter Admins/Managers
    return [
      { label: "All Contacts", value: "" },
      { label: "Vets", value: "VET" },
      { label: "Drivers", value: "DRIVER" },
    ];
  }, [user]);

  useEffect(() => {
    // Debounce search and filter
    const timer = setTimeout(() => {
      loadConversations(searchTerm, filterType || undefined);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, filterType, loadConversations]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Filter
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={14}
            />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50 appearance-none cursor-pointer"
            >
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading && conversations.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-xs">
            Loading chats...
          </div>
        ) : conversations.length === 0 ? (
          <div className="text-center p-4 text-gray-500 text-xs">
            No conversations found
          </div>
        ) : (
          conversations.map((contact) => (
            <ConversationItem
              key={contact.id}
              contact={contact}
              isActive={activeConversationId === contact.id}
              onClick={() => handleSelectConversation(contact.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ConversationList;
