import { QueryArrayResult } from 'pg';
export declare type Row = Map<string, any>;
export declare abstract class Table {
    abstract init(): Promise<void>;
    abstract insert(row: Object): Promise<number>;
    abstract update(row: Object): Promise<number>;
    abstract upsert(row: Object): Promise<number>;
    abstract readSingle(id: string): Promise<any>;
    abstract deleteSingle(id: string): Promise<number>;
    abstract query(sql: string, params?: any): Promise<QueryArrayResult>;
}
