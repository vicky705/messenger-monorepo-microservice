export enum FilterOperation {
    EQ = 'eq',
    NE = 'ne',
    GT = 'gt',
    GTE = 'gte',
    LT = 'lt',
    LTE = 'lte',
    LIKE = 'like',
    IN = 'in',
    NIN = 'nin',
}

export class FilterDto {
    key: string;
    operation: FilterOperation;
    value: any;
}

export class QueryDto {
    page?: number;
    pageSize?: number;

    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';

    filter?: FilterDto[];
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    pageSize: number;
    totalRecord: number;
    totalPage: number;
    lastPage: boolean;
}