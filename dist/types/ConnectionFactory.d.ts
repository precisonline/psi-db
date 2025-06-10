import { Connection } from './Connection';
import { Config } from './Config';
export declare class ConnectionFactory {
    private static dbs;
    static connect(config: Config): Connection;
    static getDB(config: Config): Connection;
    static close(): void;
}
//# sourceMappingURL=ConnectionFactory.d.ts.map