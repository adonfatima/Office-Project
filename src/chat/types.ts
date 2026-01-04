export enum ConversationType {
    VET = "VET",
    DRIVER = "DRIVER",
    SHELTER = "SHELTER",
}

export enum MessageType {
    TEXT = "TEXT",
    IMAGE = "IMAGE",
    FILE = "FILE",
    VIDEO = "VIDEO",
    AUDIO = "AUDIO",
    VOICE = "VOICE",
}

export enum ChatParticipantType {
    VET = "VET",
    DRIVER = "DRIVER",
    SHELTER = "SHELTER",
    USER = "USER",
}

export enum MessageDeliveryStatus {
    SENT = "SENT",
    DELIVERED = "DELIVERED",
    SEEN = "SEEN",
}

export interface LoadConversationsDto {
    page?: number;
    limit?: number;
    search?: string;
    type?: ConversationType;
}

export interface InitOrLoadSingleConversationDto {
    id: string; // Target ID (User ID or Shelter ID)
    type: ConversationType;
    page?: number;
    limit?: number;
}

export interface SendMessageDto {
    conversationId: string; // The UUID of the conversation
    content?: string;
    type?: MessageType;
    fileId?: string;
}

export interface MarkReadDto {
    messageIds: string[];
}

export interface Contact {
    id: string; // Target ID
    name: string;
    type: "VET" | "DRIVER" | "SHELTER" | "USER";
    lastMessage: string;
    lastMessageAt: string | null;
    isActive: boolean;
    conversationId: string | null;
    avatarUrl: string;
}

export interface MessageSender {
    id: string;
    name: string;
    avatarUrl?: string;
}

export interface ChatFile {
    id: string;
    url: string;
    fileType: string;
    mimeType: string;
    size: number;
}

export interface ReadByParticipant {
    id: string;
    name: string;
    type: string;
}

export interface Message {
    id: string;
    content: string;
    type: MessageType;
    sender: MessageSender;
    fileUrl: string | null;
    file: ChatFile | null;

    isMine: boolean;
    isFromShelter: boolean;
    isFromDriver: boolean;
    isFromVet: boolean;

    isRead: boolean;
    readBy: ReadByParticipant[];

    createdAt: string; // ISO Date string
    updatedAt: string; // ISO Date string
}

export interface Participant {
    id: string;
    name: string;
    role?: string;
    avatarUrl?: string;
    isActive?: boolean;
    type?: ChatParticipantType;
}

export interface SingleConversationResponse {
    conversationId: string;
    type: ConversationType;
    participant: Participant;
    messages: Message[];
    createdAt: string;
    updatedAt: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string | string[];
    data: T;
}

export interface PaginatedResponse<T> {
    success: boolean;
    message: string | string[];
    data: T[];
    metadata: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
}
