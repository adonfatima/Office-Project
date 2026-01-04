import { baseApi } from "@/redux/hooks/baseApi";
import { AnimalFilter, AnimalsResponse, ApiResponse, SingleAnimalResponse } from "@/redux/types/shelterAnimalTypes";


export const shelterAnimalApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get animals with filtering
    getAnimals: builder.query<AnimalsResponse, AnimalFilter>({
      query: ({ page = 1, limit = 10, search, species, gender, status }) => ({
        url: '/animal',
        method: 'GET',
        params: { 
          page, 
          limit, 
          ...(search && { search }),
          ...(species && { species }),
          ...(gender && { gender }),
          ...(status && { status })
        }
      }),
      providesTags: ['Animal']
    }),

    // Get animals at shelter (for dropdown/search)
    getAnimalsAtShelter: builder.query<AnimalsResponse, { search?: string; limit?: number }>({
      query: ({ search, limit = 10 }) => ({
        url: '/animal/at-shelter',
        method: 'GET',
        params: { search, limit }
      }),
      providesTags: ['Animal']
    }),

    // Get single animal by ID
    getAnimalById: builder.query<SingleAnimalResponse, string>({
      query: (id) => ({
        url: `/animal/${id}`,
        method: 'GET'
      }),
      providesTags: (_result, _error, id) => [{ type: 'Animal', id }]
    }),

    // Create new animal
    createAnimal: builder.mutation<ApiResponse, FormData>({
      query: (formData) => ({
        url: '/animal',
        method: 'POST',
        body: formData,
        formData: true
      }),
      invalidatesTags: ['Animal']
    }),

    // Update animal
    updateAnimal: builder.mutation<ApiResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/animal/${id}`,
        method: 'PATCH',
        body: formData,
        formData: true
      }),
      invalidatesTags: (_result, _error, { id }) => [
        'Animal',
        { type: 'Animal', id }
      ]
    }),

    // Delete animal
    deleteAnimal: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/animal/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Animal']
    })
  })
});

export const { 
  useGetAnimalsQuery,
  useGetAnimalsAtShelterQuery,
  useGetAnimalByIdQuery,
  useCreateAnimalMutation,
  useUpdateAnimalMutation,
  useDeleteAnimalMutation
} = shelterAnimalApi;