"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Logger_1 = require("./Logger");
const Table_1 = require("./Table");
class TablePGSQL extends Table_1.Table {
    constructor(client, tableName) {
        super();
        this.client = client;
        this.tableName = tableName;
        this.cols = [];
    }
    async init() {
        let query = {
            text: 'select get_columns($1) as col',
            values: [this.tableName],
            rowMode: ''
        };
        try {
            let result = await this.client.query(query);
            let rows = result.rows;
            for (let row of rows) {
                this.cols.push(row['col']);
            }
        }
        catch (e) {
            let msg = 'Table query failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
    }
    async insert(row) {
        let result = 0;
        let colNames = [];
        let colValues = [];
        let colParams = [];
        let colPos = 0;
        let col;
        let value;
        row.forEach((value, key) => {
            if (this.cols.includes(key)) {
                colNames[colPos] = key;
                colValues[colPos] = row.get(key);
                colParams[colPos] = '$' + (colPos + 1);
                colPos++;
            }
        });
        if (colPos > 0) {
            let sql;
            sql = 'insert into ' + this.tableName;
            sql += ' (' + colNames.join() + ')';
            sql += ' values (' + colParams.join() + ')';
            try {
                let resp = await this.client.query(sql, colValues);
                result = resp.rowCount;
            }
            catch (e) {
                let msg = 'Table insert failed';
                Logger_1.Logger.error(msg);
                Logger_1.Logger.error(e.message);
                throw msg;
            }
        }
        return (result);
    }
    async update(row) {
        let result = 0;
        let colNames = [];
        let colValues = [];
        let colSets = [];
        let colPos = 0;
        row.forEach((value, key) => {
            if (this.cols.includes(key)) {
                if (key != 'id') {
                    colPos++;
                    colNames[colPos] = key;
                    colValues[colPos] = value;
                    colSets.push(key + ' = $' + (colPos + 1));
                }
                else {
                    colValues[0] = value;
                }
            }
        });
        if (colPos > 0) {
            let sql;
            sql = 'update ' + this.tableName;
            sql += ' set ' + colSets.join();
            sql += ' where id = $1';
            //log(sql);
            try {
                let resp = await this.client.query(sql, colValues);
                result = resp.rowCount;
            }
            catch (e) {
                let msg = 'Table update failed';
                Logger_1.Logger.error(msg);
                Logger_1.Logger.error(e.message);
                throw msg;
            }
        }
        return (result);
    }
    async upsert(row) {
        let result = 0;
        let colNames = [];
        let colValues = [];
        let colSets = [];
        let colParams = [];
        let colPos = 0;
        row.forEach((value, key) => {
            if (this.cols.includes(key)) {
                colNames[colPos] = key;
                colValues[colPos] = value;
                colParams[colPos] = '$' + (colPos + 1);
                if (key != 'id') {
                    colSets.push(key + ' = $' + (colPos + 1));
                }
                colPos++;
            }
        });
        if (colPos > 0) {
            let sql;
            sql = 'insert into ' + this.tableName;
            sql += ' (' + colNames.join() + ')';
            sql += ' values (' + colParams.join() + ')';
            sql += ' on conflict (id) do update set ';
            sql += colSets.join();
            //log(sql);
            try {
                let resp = await this.client.query(sql, colValues);
                result = resp.rowCount;
            }
            catch (e) {
                let msg = 'Table upsert failed';
                Logger_1.Logger.error(msg);
                Logger_1.Logger.error(e.message);
                throw msg;
            }
        }
        return (result);
    }
    async query(sql, params = null) {
        let result;
        try {
            result = await this.client.query(sql, params);
        }
        catch (e) {
            let msg = 'Table query failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
    async readSingle(id) {
        let result = null;
        let query = {
            text: 'select * from ' + this.tableName + ' where id = $1',
            values: [id]
        };
        try {
            result = await this.client.query(query);
            result = result.rows[0];
        }
        catch (e) {
            let msg = 'Table readSingle failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
    async deleteSingle(id) {
        let result = 0;
        let query = {
            text: 'delete from ' + this.tableName + ' where id = $1',
            values: [id]
        };
        try {
            let resp = await this.client.query(query);
            result = resp.rowCount;
        }
        catch (e) {
            let msg = 'Table deleteSingle failed';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return (result);
    }
}
exports.TablePGSQL = TablePGSQL;
//# sourceMappingURL=TablePGSQL.js.map