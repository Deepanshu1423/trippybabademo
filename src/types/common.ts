export type Region = 'domestic' | 'international';
export type Pagination = { page: number; pageSize: number; total: number; totalPages: number };
export type ApiResponse<T> = { data: T };
export type PaginatedResponse<T> = ApiResponse<T[]> & { pagination: Pagination };
