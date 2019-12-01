import { QueryResult } from 'pg';
import { ClientPGSQL } from './ClientPGSQL';
import { Table } from './Table';
import { Row } from './Row';
export declare class TablePGSQL extends Table {
    private client;
    private tableName;
    private cols;
    constructor(client: ClientPGSQL, tableName: string);
    init(): Promise<void>;
    insert(row: Row): Promise<number>;
    update(row: Row): Promise<number>;
    upsert(row: Row): Promise<number>;
    query(sql: any, params?: any): Promise<QueryResult>;
    readSingle(id: string): Promise<any>;
    deleteSingle(id: string): Promise<number>;
}
