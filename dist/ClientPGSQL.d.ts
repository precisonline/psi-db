import { Pool, QueryArrayResult } from 'pg';
import { Client } from './Client';
import { Table } from './Table';
export declare class ClientPGSQL extends Client {
    private pool;
    private client;
    constructor(pool: Pool);
    connect(): Promise<void>;
    close(): void;
    begin(): Promise<boolean>;
    commit(): Promise<boolean>;
    rollback(): Promise<boolean>;
    query(sql: any, params?: any): Promise<QueryArrayResult>;
    open(tableName: string): Promise<Table>;
}
