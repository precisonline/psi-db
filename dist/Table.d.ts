import { Connection } from './Connection';
import { Row } from './Row';
export declare class Table {
    private conn;
    tableName: string;
    cols: string[];
    static open(conn: Connection, tableName: string): Promise<Table>;
    constructor(conn: Connection, tableName: string);
    close(): Promise<void>;
    insert(row: Row): Promise<number>;
    update(row: Row): Promise<number>;
    upsert(row: Row): Promise<number>;
    readSingle(id: string): Promise<any>;
    deleteSingle(id: string): Promise<number>;
    query(sql: string, params?: any): Promise<Map<string, any>>;
}
//# sourceMappingURL=Table.d.ts.map