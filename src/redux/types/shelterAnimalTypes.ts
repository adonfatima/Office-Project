/* eslint-disable @typescript-eslint/no-explicit-any */
export type AnimalStatus = 
  | 'AT_SHELTER' 
  | 'IN_TRANSIT' 
  | 'ADOPTED' 
  | 'PENDING';

export type AnimalGender = 'MALE' | 'FEMALE';
export type AnimalSpecies = 'DOG' | 'CAT' | 'OTHER';

export interface Animal {
  id: string;
  name: string;
  message:any;
  breed: string;
  age: number;
  weight: number;
  species: AnimalSpecies;
  gender: AnimalGender;
  color: string;
  specialNeeds: string;
  medicalNotes: string;
  behaviorNotes: string;
  bondedWithId: string | null;
  shelterId: string;
  imageId: string | null;
  imageUrl: string | null;
  status: AnimalStatus;
  createdAt: string;
  updatedAt: string;
  animalName: string
  location:any;
  image?: any;
  shelter?: {
    id: string;
    name: string;
    address: string | null;
    phone: string | null;
  };
}

export interface CreateAnimalRequest {
  name: string;
  breed: string;
  species: AnimalSpecies;
  gender: AnimalGender;
  age?: number;
  weight?: number;
  color?: string;
  specialNeeds?: string;
  medicalNotes?: string;
  behaviorNotes?: string;
  image?: File;
}

export interface UpdateAnimalRequest extends Partial<CreateAnimalRequest> {
  id: string;
}

export interface AnimalFilter {
  page?: number;
  limit?: number;
  search?: string;
  species?: AnimalSpecies;
  gender?: AnimalGender;
  status?: AnimalStatus;
}



export interface AnimalsResponse {
  success: boolean;
  message: string;
  data: Animal[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface SingleAnimalResponse {
  success: boolean;
  message: string;
  data: Animal;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data: Animal | null;
}