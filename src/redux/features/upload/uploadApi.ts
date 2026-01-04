import { baseApi } from "../../hooks/baseApi";

export interface UploadFileResponse {
    id: string;
    url: string;
    fileType: string;
    mimeType: string;
    size: number;
    filename: string;
    originalFilename: string;
}

export const uploadApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        uploadFiles: builder.mutation<
            { success: boolean; data: { files: UploadFileResponse[]; count: number } },
            FormData
        >({
            query: (formData) => ({
                url: "/upload",
                method: "POST",
                body: formData,
            }),
        }),
    }),
});

export const { useUploadFilesMutation } = uploadApi;
