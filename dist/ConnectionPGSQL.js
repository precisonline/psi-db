"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionPGSQL = void 0;
const pg_1 = require("pg");
class ConnectionPGSQL {
    constructor(config) {
        let params = {
            "host": config.host,
            "user": config.user,
            "password": config.pass,
            "port": config.port,
            "database": config.db
        };
        this.pool = new pg_1.Pool(params);
        this.config = config;
    }
    async query(sql, params = null) {
        let result = await this.pool.query(sql, params);
        return (result.rows);
    }
    close() {
        this.pool.end();
    }
    async begin() {
        let result = false;
        await this.pool.query('BEGIN');
        result = true;
        return (result);
    }
    async commit() {
        let result = false;
        await this.pool.query('COMMIT');
        result = true;
        return (result);
    }
    async rollback() {
        let result = false;
        await this.pool.query('ROLLBACK');
        result = true;
        return (result);
    }
    async loadMetaData(table) {
        let req = {
            text: 'SELECT column_name, data_type, character_maximum_length, is_nullable, is_identity\
			 FROM information_schema.columns WHERE table_catalog = $1 and table_name = $2',
            values: [this.config.db, table.tableName],
            rowMode: ''
        };
        let result = await this.pool.query(req);
        let rows = result.rows;
        for (let row of rows) {
            table.cols.push(row['col']);
        }
    }
    async insert(table, row) {
        let result = 0;
        if (table.cols.length == 0) {
            await this.loadMetaData(table);
        }
        let colNames = [];
        let colValues = [];
        let colParams = [];
        let colPos = 0;
        let col;
        let value;
        row.forEach((value, key) => {
            if (table.cols.includes(key)) {
                row.set(key, value);
                if (row.isChanged(key)) {
                    colNames[colPos] = key;
                    colValues[colPos] = row.get(key);
                    colParams[colPos] = '$' + (colPos + 1);
                    colPos++;
                }
            }
        });
        if (colPos > 0) {
            let sql;
            sql = 'insert into ' + table.tableName;
            sql += ' (' + colNames.join() + ')';
            sql += ' values (' + colParams.join() + ')';
            let resp = await this.pool.query(sql, colValues);
            result = resp.rowCount;
        }
        return (result);
    }
    async update(table, row) {
        let result = 0;
        if (table.cols.length == 0) {
            await this.loadMetaData(table);
        }
        let colNames = [];
        let colValues = [];
        let colSets = [];
        let colPos = 0;
        row.forEach((value, key) => {
            if (table.cols.includes(key)) {
                row.set(key, value);
                if (key != 'id') {
                    colPos++;
                    colNames[colPos] = key;
                    colValues[colPos] = value;
                    colSets.push(key + ' = $' + (colPos + 1));
                }
                else {
                    if (row.isChanged(key)) {
                        colValues[0] = value;
                    }
                }
            }
        });
        if (colPos > 0) {
            let sql;
            sql = 'update ' + table.tableName;
            sql += ' set ' + colSets.join();
            sql += ' where id = $1';
            let resp = await this.pool.query(sql, colValues);
            result = resp.rowCount;
        }
        return (result);
    }
    async upsert(table, row) {
        let result = 0;
        if (table.cols.length == 0) {
            await this.loadMetaData(table);
        }
        let colNames = [];
        let colValues = [];
        let colSets = [];
        let colParams = [];
        let colPos = 0;
        row.forEach((value, key) => {
            if (table.cols.includes(key)) {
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
            sql = 'insert into ' + table.tableName;
            sql += ' (' + colNames.join() + ')';
            sql += ' values (' + colParams.join() + ')';
            sql += ' on conflict (id) do update set ';
            sql += colSets.join();
            let resp = await this.pool.query(sql, colValues);
            result = resp.rowCount;
        }
        return (result);
    }
    async readSingle(table, id) {
        let req = {
            text: 'select * from ' + table.tableName + ' where id = $1',
            values: [id]
        };
        let result = await this.pool.query(req);
        result = result.rows[0];
        return (result);
    }
    async deleteSingle(table, id) {
        let result = 0;
        let query = {
            text: 'delete from ' + table.tableName + ' where id = $1',
            values: [id]
        };
        let resp = await this.pool.query(query);
        result = resp.rowCount;
        return (result);
    }
}
exports.ConnectionPGSQL = ConnectionPGSQL;
