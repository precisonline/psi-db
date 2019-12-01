import { QueryResult } from 'pg';
import { Client } from './Client';
export declare abstract class Connection {
    abstract close(): Promise<void>;
    abstract connect(): Promise<Client>;
    abstract query(sql: string, params?: any): Promise<QueryResult>;
}
