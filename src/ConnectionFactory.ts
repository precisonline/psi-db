import { Connection }      from './Connection';
import { ConnectionPGSQL } from './ConnectionPGSQL';
import { Config }          from './Config';
//import { Logger }          from './Logger';

export class ConnectionFactory {
    private static defaultConfig : Config;
    private static dbs           : Map<string, Connection> = new Map<string, Connection>();
    
    public static setDefault(config : Config) : void {
        this.defaultConfig = config;
    }

    public static connect(tableName : string) : Connection {
        let result : Connection;

        if (this.dbs.has(tableName)) {
            result = this.dbs.get(tableName)!;
        } else {

            let config : Config = this.defaultConfig;
            if (ConnectionFactory.dbs.has(config.name)) {
                result = this.dbs.get(config.name)!;
            } else {
                result = this.getDB(config);
                this.dbs.set(config.name, result);
            }
            
            return(result);
        }

        return (result);

    }

    public static getDB(config : Config) : Connection {
        let db : Connection;

        switch (config.type) {
            case 'pg':
                db = new ConnectionPGSQL(config);
                break;
            default:
                let msg : string = 'Database type is not supported';
                //Logger.error(msg);
                throw msg;
                break;
        }

        return (db);
    }

    public static close() : void {
        this.dbs.forEach(element => {
            element.close();
        });
    }
}