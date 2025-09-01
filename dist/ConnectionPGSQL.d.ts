import { PoolClient } from 'pg';
import { Config } from './Config';
import { Connection } from './Connection';
import { Table } from './Table';
import { Row } from './Row';
export declare class ConnectionPGSQL implements Connection {
    private pool;
    private config;
    private client;
    constructor(config: Config);
    getPoolClient(): Promise<PoolClient>;
    query(sql: any, params?: any): Promise<Array<Row>>;
    close(): void;
    begin(): Promise<boolean>;
    commit(): Promise<boolean>;
    rollback(): Promise<boolean>;
    private loadMetaData;
    insert(table: Table, row: Row): Promise<number>;
    update(table: Table, row: Row): Promise<number>;
    upsert(table: Table, row: Row): Promise<number>;
    readSingle(table: Table, id: string): Promise<Row>;
    deleteSingle(table: Table, id: string): Promise<number>;
}
//# sourceMappingURL=ConnectionPGSQL.d.ts.map