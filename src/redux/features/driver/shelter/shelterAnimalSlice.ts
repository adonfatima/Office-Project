
import { Animal } from '@/redux/types/shelterAnimalTypes';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';


interface ShelterAnimalState {
  animals: Animal[];
  loading: boolean;
  error: string | null;
  selectedAnimal: Animal | null;
  currentPage: number;
  totalPages: number;
  totalAnimals: number;
  filters: {
    search: string;
    species: string;
    gender: string;
    status: string;
  };
}

const initialState: ShelterAnimalState = {
  animals: [],
  loading: false,
  error: null,
  selectedAnimal: null,
  currentPage: 1,
  totalPages: 0,
  totalAnimals: 0,
  filters: {
    search: '',
    species: '',
    gender: '',
    status: '',
  },
};

const shelterAnimalSlice = createSlice({
  name: 'shelterAnimal',
  initialState,
  reducers: {
    setAnimals: (state, action: PayloadAction<Animal[]>) => {
      state.animals = action.payload;
    },
    setSelectedAnimal: (state, action: PayloadAction<Animal | null>) => {
      state.selectedAnimal = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ShelterAnimalState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setPagination: (state, action: PayloadAction<{ page: number; total: number; totalPages: number }>) => {
      state.currentPage = action.payload.page;
      state.totalAnimals = action.payload.total;
      state.totalPages = action.payload.totalPages;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    // Helper to convert API response to UI Animal
    addOrUpdateAnimal: (state, action: PayloadAction<Animal>) => {
      const index = state.animals.findIndex(animal => animal.id === action.payload.id);
      if (index >= 0) {
        state.animals[index] = action.payload;
      } else {
        state.animals.unshift(action.payload);
      }
    },
    removeAnimal: (state, action: PayloadAction<string>) => {
      state.animals = state.animals.filter(animal => animal.id !== action.payload);
    },
  },
});

export const {
  setAnimals,
  setSelectedAnimal,
  setLoading,
  setError,
  setFilters,
  setPagination,
  resetFilters,
  addOrUpdateAnimal,
  removeAnimal,
} = shelterAnimalSlice.actions;

export default shelterAnimalSlice.reducer;









// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { Animal } from './shelterAnimalTypes';

// interface ShelterAnimalState {
//   animals: Animal[];
//   loading: boolean;
//   error: string | null;
//   selectedAnimal: Animal | null;
//   currentPage: number;
//   totalPages: number;
//   totalAnimals: number;
//   filters: {
//     search: string;
//     species: string;
//     gender: string;
//     status: string;
//   };
// }

// const initialState: ShelterAnimalState = {
//   animals: [],
//   loading: false,
//   error: null,
//   selectedAnimal: null,
//   currentPage: 1,
//   totalPages: 0,
//   totalAnimals: 0,
//   filters: {
//     search: '',
//     species: '',
//     gender: '',
//     status: '',
//   },
// };

// const shelterAnimalSlice = createSlice({
//   name: 'shelterAnimal',
//   initialState,
//   reducers: {
//     setAnimals: (state, action: PayloadAction<Animal[]>) => {
//       state.animals = action.payload;
//     },
//     setSelectedAnimal: (state, action: PayloadAction<Animal | null>) => {
//       state.selectedAnimal = action.payload;
//     },
//     setLoading: (state, action: PayloadAction<boolean>) => {
//       state.loading = action.payload;
//     },
//     setError: (state, action: PayloadAction<string | null>) => {
//       state.error = action.payload;
//     },
//     setFilters: (state, action: PayloadAction<Partial<ShelterAnimalState['filters']>>) => {
//       state.filters = { ...state.filters, ...action.payload };
//     },
//     setPagination: (state, action: PayloadAction<{ page: number; total: number; totalPages: number }>) => {
//       state.currentPage = action.payload.page;
//       state.totalAnimals = action.payload.total;
//       state.totalPages = action.payload.totalPages;
//     },
//     resetFilters: (state) => {
//       state.filters = initialState.filters;
//     },
//     addOrUpdateAnimal: (state, action: PayloadAction<Animal>) => {
//       const index = state.animals.findIndex(animal => animal.id === action.payload.id);
//       if (index >= 0) {
//         state.animals[index] = action.payload;
//       } else {
//         state.animals.unshift(action.payload);
//       }
//     },
//     removeAnimal: (state, action: PayloadAction<string>) => {
//       state.animals = state.animals.filter(animal => animal.id !== action.payload);
//     },
//     clearAnimals: (state) => {
//       state.animals = [];
//       state.selectedAnimal = null;
//     },
//   },
// });

// export const {
//   setAnimals,
//   setSelectedAnimal,
//   setLoading,
//   setError,
//   setFilters,
//   setPagination,
//   resetFilters,
//   addOrUpdateAnimal,
//   removeAnimal,
//   clearAnimals,
// } = shelterAnimalSlice.actions;

// export default shelterAnimalSlice.reducer;