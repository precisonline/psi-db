import { Connection }      from './Connection';
import { ConnectionPGSQL } from './ConnectionPGSQL';
import { Config }          from './Config';

export class ConnectionFactory {
    private static defaultConfig : Config;
    private static dbs           : Map<string, Connection> = new Map<string, Connection>();
    
    public static connect(config : Config) : Connection {
        let result : Connection;

        if (ConnectionFactory.dbs.has(config.name)) {
            result = this.dbs.get(config.name)!;
        } else {
            result = this.getDB(config);
            this.dbs.set(config.name, result);
        }
            
        return(result);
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