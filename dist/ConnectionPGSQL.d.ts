import { QueryResult } from 'pg';
import { ClientPGSQL } from './ClientPGSQL';
import { Config } from './Config';
import { Connection } from './Connection';
export declare class ConnectionPGSQL extends Connection {
    private pool;
    constructor(config: Config);
    close(): Promise<void>;
    connect(): Promise<ClientPGSQL>;
    query(sql: any, params?: any): Promise<QueryResult>;
}
