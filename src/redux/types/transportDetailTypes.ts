import { TransportPriority, TransportStatus } from "./shelterTransportTypes";

export interface Animal {
    id: string;
    name: string;
    species: string;
    breed: string | null;
    gender: string;
    status: string;
    age?: string;
    weight?: string;
    specialNeeds?: string;
    medicalNotes?: string;
}

export interface BondedPair extends Animal { }

export interface Driver {
    id: string;
    name: string;
    email: string;
    profilePictureUrl: string | null;
    phone: string;
    vehicleType: string;
    vehicleCapacity: number;
    yearsOfExperience: number;
    vehicle?: string;
    licensePlate?: string;
    experience?: string;
}

export interface Vet {
    id: string;
    name: string;
    email: string;
    profilePictureUrl: string | null;
    phone: string | null;
    license: string | null;
    description: string | null;
}

export interface Shelter {
    id: string;
    name: string;
    address: string | null;
    phone: string | null;
    description: string | null;
    logoUrl: string | null;
}

export interface RoutePoint {
    location: string;
    latitude: number;
    longitude: number;
    name?: string;
    phone?: string;
    email?: string;
}

export interface Route {
    from: RoutePoint;
    to: RoutePoint;
}

export interface TimelineEntry {
    status: TransportStatus;
    note: string;
    latitude: number;
    longitude: number;
    changedAt: string;
}

export interface TransportDetail {
    id: string;
    transportNote: string;
    priority: TransportPriority;
    status: TransportStatus;
    vetClearanceRequired: boolean;
    vetClearanceType: string;
    animal: Animal;
    bondedPair: BondedPair | null;
    driver: Driver | null;
    vet: Vet | null;
    shelter: Shelter | null;
    route: Route;
    timeline: TimelineEntry[];
    transportDate: string;
    createdAt: string;
    updatedAt: string;
    note?: string; // Some versions might use 'note' instead of 'transportNote' or both
    handlerNotes?: string;
}

export interface TransportDetailResponse {
    success: boolean;
    message: string;
    data: TransportDetail;
}
