import { Connection } from './Connection';
import { Config } from './Config';
export declare class ConnectionFactory {
    static connect(config: Config): Connection;
}
