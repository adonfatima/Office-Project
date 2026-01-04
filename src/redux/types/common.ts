export type TResponse<T> = {
    data: T;
    message: string;
    success: boolean;
};

export type TPaginatedResponse<T> = {
    data: T[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
    message: string;
    success: boolean;
};
