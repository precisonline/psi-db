"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
let tableCache = new Map();
class Table {
    static async open(conn, tableName) {
        let result = tableCache.get(tableName);
        if (!result) {
            result = new Table(conn, tableName);
        }
        return (result);
    }
    constructor(conn, tableName) {
        this.conn = conn;
        this.tableName = tableName;
        this.cols = [];
    }
    async close() {
        this.conn.close();
    }
    async insert(row) {
        return (await this.conn.insert(this, row));
    }
    async update(row) {
        return (await this.conn.update(this, row));
    }
    async upsert(row) {
        return (await this.conn.upsert(this, row));
    }
    async readSingle(id) {
        return (await this.conn.readSingle(this, id));
    }
    async deleteSingle(id) {
        return (await this.conn.deleteSingle(this, id));
    }
    ;
    async query(sql, params) {
        return (await this.conn.query(sql, params));
    }
}
exports.Table = Table;
