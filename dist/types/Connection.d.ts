import { Table } from './Table';
import { Row } from './Row';
export interface Connection {
    close(): void;
    begin(): Promise<boolean>;
    commit(): Promise<boolean>;
    rollback(): Promise<boolean>;
    insert(table: Table, row: Row): Promise<number>;
    update(table: Table, row: Row): Promise<number>;
    upsert(table: Table, row: Row): Promise<number>;
    query(sql: string, params?: any): Promise<any>;
    readSingle(table: Table, id: string): Promise<any>;
    deleteSingle(table: Table, id: string): Promise<number>;
}
//# sourceMappingURL=Connection.d.ts.map