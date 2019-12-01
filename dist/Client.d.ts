import { QueryArrayResult } from "pg";
import { Table } from "./Table";
export declare abstract class Client {
    abstract begin(): Promise<boolean>;
    abstract close(): void;
    abstract commit(): Promise<boolean>;
    abstract connect(): Promise<void>;
    abstract open(tableName: string): Promise<Table>;
    abstract query(sql: any, param?: any): Promise<QueryArrayResult>;
    abstract rollback(): Promise<boolean>;
}
