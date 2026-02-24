export interface App {
    appId: string;
    appName: string;
    appSources: string[];
    category: string
}

export interface AppListResponse {
    appRows:App[];
    totalCount:number
}

export interface PutAppListQuery {
    appName: string,
    category: string,
    pageNumber: number,
    pageSize: number
}