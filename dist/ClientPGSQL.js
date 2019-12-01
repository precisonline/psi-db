"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Client_1 = require("./Client");
const TablePGSQL_1 = require("./TablePGSQL");
const Logger_1 = require("./Logger");
class ClientPGSQL extends Client_1.Client {
    constructor(pool) {
        super();
        this.pool = pool;
    }
    async connect() {
        try {
            this.client = await this.pool.connect();
        }
        catch (e) {
            let msg = 'Client connect failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
    }
    close() {
        this.client.release();
    }
    async begin() {
        let result = false;
        try {
            await this.client.query('BEGIN');
            result = true;
        }
        catch (e) {
            let msg = 'BEGIN failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
    async commit() {
        let result = false;
        try {
            await this.client.query('COMMIT');
            result = true;
        }
        catch (e) {
            let msg = 'Commit failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
    async rollback() {
        let result = false;
        try {
            await this.client.query('ROLLBACK');
            result = true;
        }
        catch (e) {
            let msg = 'ROLLBACK failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
    async query(sql, params = null) {
        let result;
        try {
            result = this.client.query(sql, params);
        }
        catch (e) {
            let msg = 'Client query failed - ' + sql;
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
    async open(tableName) {
        let table;
        try {
            table = new TablePGSQL_1.TablePGSQL(this, tableName);
            await table.init();
        }
        catch (e) {
            let msg = 'Client open failed on table "' + tableName + '"';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (table);
    }
}
exports.ClientPGSQL = ClientPGSQL;
//# sourceMappingURL=ClientPGSQL.js.map