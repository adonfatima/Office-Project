import React from "react";
import { cn } from "../lib/utils";
import { formatDistanceToNow } from "date-fns";
import { Contact } from "./types";

interface ConversationItemProps {
  contact: Contact;
  isActive: boolean;
  onClick: () => void;
}

const ConversationItem: React.FC<ConversationItemProps> = ({
  contact,
  isActive,
  onClick,
}) => {
  // console.log(contact);
  return (
    <div
      onClick={onClick}
      className={cn(
        "flex items-center p-3 cursor-pointer hover:bg-gray-100 transition-colors rounded-lg",
        isActive && "bg-blue-50"
      )}
    >
      <div className="relative">
        <img
          src={contact.avatarUrl || "https://via.placeholder.com/40"}
          alt={contact.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        {contact.isActive && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
        )}
      </div>
      <div className="ml-3 flex-1 overflow-hidden">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 overflow-hidden">
            <h4 className="font-medium text-gray-900 truncate">
              {contact.name}
            </h4>
            <span
              className={cn(
                "text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0",
                contact.type === "VET" && "bg-blue-100 text-blue-700",
                contact.type === "DRIVER" && "bg-amber-100 text-amber-700",
                contact.type === "SHELTER" && "bg-emerald-100 text-emerald-700",
                contact.type === "USER" && "bg-gray-100 text-gray-700"
              )}
            >
              {contact.type}
            </span>
          </div>
          {contact.lastMessageAt && (
            <span className="text-xs text-gray-500 ml-2 whitespace-nowrap shrink-0">
              {formatDistanceToNow(new Date(contact.lastMessageAt), {
                addSuffix: true,
              })}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500 truncate flex-1">{contact.lastMessage}</p>
          <span className={cn(
            "text-[10px] ml-2 shrink-0 capitalize",
            contact.isActive ? "text-green-500" : "text-gray-400"
          )}>
            {contact.isActive ? "Online" : "Offline"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ConversationItem;
