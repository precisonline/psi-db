"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionPGSQL = void 0;
const pg_1 = require("pg");
const Row_1 = require("./Row");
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
        this.client = null;
        this.config = config;
    }
    async getPoolClient() {
        this.client = await this.pool.connect();
        return (this.client);
    }
    async query(sql, params = null) {
        let result = new Array;
        let qresult = await this.pool.query(sql, params);
        for (let thisRow of qresult.rows) {
            var row = new Row_1.Row(thisRow);
            result.push(row);
        }
        return (result);
    }
    close() {
        if (this.client) {
            this.client.release();
        }
        this.pool.end();
    }
    async begin() {
        let result = false;
        try {
            await this.getPoolClient();
            if (this.client) {
                await this.client.query('BEGIN');
                result = true;
            }
        }
        catch (e) {
            this.client = null;
        }
        return (result);
    }
    async commit() {
        let result = false;
        try {
            await this.getPoolClient();
            if (this.client) {
                await this.pool.query('COMMIT');
                this.client.release();
                this.client = null;
                result = true;
            }
        }
        catch (e) {
            throw 'Failed commit: ' + e;
        }
        return (result);
    }
    async rollback() {
        let result = false;
        try {
            await this.getPoolClient();
            if (this.client) {
                await this.pool.query('ROLLBACK');
                this.client.release();
                this.client = null;
                result = true;
            }
        }
        catch (e) {
            throw 'Failed rollback: ' + e;
        }
        return (result);
    }
    async loadMetaData(table) {
        let db = this.config.db;
        let schema = '';
        let name = '';
        const tableNameParts = table.tableName.split('.');
        const tableNamePartsCnt = tableNameParts.length;
        switch (tableNamePartsCnt) {
            case 1:
                [schema, name] = ['public', tableNameParts[0]];
                break;
            case 2:
                [schema, name] = [tableNameParts[0], tableNameParts[1]];
                break;
            case 3:
                [db, schema, name] = [tableNameParts[0], tableNameParts[1], tableNameParts[2]];
                break;
        }
        let req = {
            text: 'SELECT column_name, data_type, character_maximum_length, is_nullable, is_identity\
			 FROM information_schema.columns WHERE table_catalog = $1 and table_schema = $2 and table_name = $3',
            values: [db, schema, name],
            rowMode: ''
        };
        let result = await this.pool.query(req);
        let rows = result.rows;
        for (let row of rows) {
            table.cols.push(row['column_name']);
        }
    }
    async insert(table, row) {
        let result = 0;
        try {
            if (this.client === null) {
                await this.getPoolClient();
            }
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
                if (this.client) {
                    let resp = await this.client.query(sql, colValues);
                    result = resp.rowCount;
                }
            }
        }
        catch (e) {
            throw 'Failed insert: ' + e;
        }
        return (result);
    }
    async update(table, row) {
        let result = 0;
        try {
            if (this.client === null) {
                await this.getPoolClient();
            }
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
                if (this.client) {
                    let resp = await this.client.query(sql, colValues);
                    result = resp.rowCount;
                }
            }
        }
        catch (e) {
            throw 'Failed update: ' + e;
        }
        return (result);
    }
    async upsert(table, row) {
        let result = 0;
        try {
            if (this.client === null) {
                await this.getPoolClient();
            }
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
                if (this.client) {
                    let resp = await this.client.query(sql, colValues);
                    result = resp.rowCount;
                }
            }
        }
        catch (e) {
            throw 'Failed upsert: ' + e;
        }
        return (result);
    }
    async readSingle(table, id) {
        let req = {
            text: 'select * from ' + table.tableName + ' where id = $1',
            values: [id]
        };
        let result = await this.pool.query(req);
        result = new Row_1.Row({ ...result.rows[0] });
        return (result);
    }
    async deleteSingle(table, id) {
        let result = 0;
        let query = {
            text: 'delete from ' + table.tableName + ' where id = $1',
            values: [id]
        };
        try {
            await this.getPoolClient();
            if (this.client) {
                let resp = await this.client.query(query);
                result = resp.rowCount;
            }
            else {
                throw 'Unable to procure client from pool';
            }
        }
        catch (e) {
            throw 'Failed deleteSingle: ' + e;
        }
        return (result);
    }
}
exports.ConnectionPGSQL = ConnectionPGSQL;
