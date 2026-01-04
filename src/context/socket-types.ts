import { EventsEnum } from "./event-enum";

export interface Meta {
    performedBy: string;
    recordType: string;
    recordId: string;
    others?: Record<string, any>;
    [key: string]: any;
}

export interface NotificationPayload {
    notificationId: string;
    type: EventsEnum;
    title: string;
    message: string;
    createdAt: string;
    meta: Meta;
    isRead?: boolean;
}

export interface Milestone {
    name: string;
    distanceFromPickup: number;
    eta: string;
}

export interface TransportTimeline {
    id: string;
    transportId: string;
    status: string;
    latitude: number;
    longitude: number;
    note: string | null;
    createdAt: string;
}

export interface TransportLiveData {
    transportId: string;
    animalId: string;
    animalName: string;
    animalBreed: string;
    bondedAnimalId?: string;
    bondedAnimalName?: string;
    bondedAnimalBreed?: string;
    status: string;
    pickUpLocation: string;
    pickUpLatitude: number;
    pickUpLongitude: number;
    dropOffLocation: string;
    dropOffLatitude: number;
    dropOffLongitude: number;
    driverId?: string;
    driverName: string;
    currentLocation: string;
    currentLatitude: number;
    currentLongitude: number;
    driverConnected: boolean;
    lastLocationPing?: string;
    totalDistance: number;
    distanceRemaining: number;
    progressPercentage: number;
    estimatedTotalTimeMinutes: number;
    estimatedTimeRemainingMinutes: number;
    estimatedDropOffTime: string;
    milestones: Milestone[];
    weatherUpdates?: Array<{
        location: string;
        condition: string;
        temperature: number | null;
        timestamp: string;
    }>;
    timeLine: TransportTimeline[];
    shelterId: string;
    shelterName?: string;
    routePolyline: string;
}

export interface SocketResponse<T> {
    success: boolean;
    data: T;
    message: string;
}
