"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionFactory = void 0;
const ConnectionPGSQL_1 = require("./ConnectionPGSQL");
class ConnectionFactory {
    static connect(config) {
        let result;
        if (ConnectionFactory.dbs.has(config.name)) {
            result = this.dbs.get(config.name);
        }
        else {
            result = this.getDB(config);
            this.dbs.set(config.name, result);
        }
        return (result);
    }
    static getDB(config) {
        let db;
        switch (config.type) {
            case 'pg':
                db = new ConnectionPGSQL_1.ConnectionPGSQL(config);
                break;
            default:
                const msg = 'Database type is not supported';
                //Logger.error(msg);
                throw Error(msg);
                break;
        }
        return (db);
    }
    static close() {
        this.dbs.forEach(element => {
            element.close();
        });
    }
}
exports.ConnectionFactory = ConnectionFactory;
ConnectionFactory.dbs = new Map();
