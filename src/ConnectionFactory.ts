import { Connection }      from './Connection';
import { ConnectionPGSQL } from './ConnectionPGSQL';
import { Config }          from './Config';
import { Logger }          from './Logger';

export class ConnectionFactory {
    public static connect(config : Config) : Connection {
        let result : Connection;

        switch (config.type) {
            case 'pg':
                result = new ConnectionPGSQL(config);
                break;
            default:
                let msg : string = 'Database type is not supported';
                Logger.error(msg);
                throw msg;
                break;
        }

        return (result);
    }
}