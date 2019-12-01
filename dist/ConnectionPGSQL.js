"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const ClientPGSQL_1 = require("./ClientPGSQL");
const Connection_1 = require("./Connection");
const Logger_1 = require("./Logger");
class ConnectionPGSQL extends Connection_1.Connection {
    constructor(config) {
        super();
        let params = {
            "user": config.user,
            "host": config.host,
            "database": config.db,
            "password": config.pass,
            "port": config.port
        };
        try {
            this.pool = new pg_1.Pool(params);
        }
        catch (e) {
            let msg = 'Unable to create pool';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
    }
    async close() {
        await this.pool.end();
    }
    async connect() {
        let client = new ClientPGSQL_1.ClientPGSQL(this.pool);
        try {
            await client.connect();
        }
        catch (e) {
            let msg = 'Unable to create new client';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (client);
    }
    async query(sql, params = null) {
        let result;
        try {
            result = await this.pool.query(sql, params);
        }
        catch (e) {
            let msg = 'Query failed: ' + sql;
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
}
exports.ConnectionPGSQL = ConnectionPGSQL;
//# sourceMappingURL=ConnectionPGSQL.js.map