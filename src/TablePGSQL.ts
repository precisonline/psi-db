import { QueryArrayResult,QueryResult,QueryResultRow } from 'pg';
import { ClientPGSQL }    from './ClientPGSQL';
import { Logger }         from './Logger';
import { Table }          from './Table';
import { Row }            from './Row';

export class TablePGSQL extends Table {
	
	private client    : ClientPGSQL;
	private tableName : string;
	private cols      : string[];
	
	constructor(client : ClientPGSQL, tableName : string) {
		super();
		this.client    = client;
		this.tableName = tableName;
		this.cols      = [];
	}

	async init() : Promise<void> {
		let query = {
			text: 'select get_columns($1) as col',
			values: [this.tableName],
			rowMode: ''
		};

		try {
			let result : QueryResult = await this.client.query(query);
			let rows = result.rows;
			for(let row of rows) {
				this.cols.push(row['col']);
			}
		} catch (e) {
			let msg : string = 'Table query failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
	}

	async close() : Promise<void> {
		await this.client.close();
	}
	async insert(row : Row) : Promise<number> {
		let result : number = 0;

		let colNames  : string[] = [];
		let colValues : string[] = [];
		let colParams : string[] = [];
	
		let colPos : number = 0;
		let col : string;
		let value : any;

		row.forEach((value,key) => {
			if (this.cols.includes(key)) {
				colNames[colPos]  = key;
				colValues[colPos] = row.get(key);
				colParams[colPos] = '$' + (colPos + 1);
	
				colPos++;
			}
		});
	
		if (colPos > 0) {
			let sql : string;

			sql = 'insert into ' + this.tableName;
			sql += ' (' + colNames.join() + ')';
			sql += ' values (' + colParams.join() + ')';
	
			try {
				let resp : QueryArrayResult = await this.client.query(sql, colValues);
				result = resp.rowCount;
			} catch (e) {
				let msg : string = 'Table insert failed';
				Logger.error(msg);
				Logger.error(e.message);
				throw msg;
			}
		}
		
		return (result);
	}

	async update(row : Row) : Promise<number> {
		let result : number = 0;
		
		let colNames  : string[]  = [];
		let colValues : string[]  = [];
		let colSets   : string[]  = [];
	
		let colPos : number = 0;
		row.forEach((value,key) => {
			if (this.cols.includes(key)) {
				if (key != 'id') {
					colPos++;
					colNames[colPos]     = key;
					colValues[colPos]    = value;
					colSets.push(key + ' = $' + (colPos + 1));
				} else {
					colValues[0]         = value;
				}
			}
		});
	
		if (colPos > 0) {
			let sql : string;
			sql  = 'update ' + this.tableName;
			sql += ' set ' + colSets.join();
			sql += ' where id = $1'
			//log(sql);
			try {
				let resp : QueryArrayResult = await this.client.query(sql, colValues);
				result = resp.rowCount;
			} catch (e) {
				let msg : string = 'Table update failed';
				Logger.error(msg);
				Logger.error(e.message);
				throw msg;
			}
		}

		return (result);
	}

	async upsert(row : Row) : Promise<number> {
		let result : number = 0;

		let colNames  : string[] = [];
		let colValues : string[] = [];
		let colSets   : string[] = [];
		let colParams : string[] = [];
	
		let colPos : number = 0;
		row.forEach((value,key) => {
			if (this.cols.includes(key)) {
				colNames[colPos]  = key;
				colValues[colPos] = value;
				colParams[colPos] = '$' + (colPos + 1);
	
				if (key != 'id') {
					colSets.push(key + ' = $' + (colPos + 1));
				}
	
				colPos++;
			}
		});
	
		if (colPos > 0) {
			let sql : string;

			sql = 'insert into ' + this.tableName;
			sql += ' (' + colNames.join() + ')';
			sql += ' values (' + colParams.join() + ')';
			sql += ' on conflict (id) do update set ';
			sql += colSets.join();
	
			//log(sql);
			try {
				let resp : QueryArrayResult = await this.client.query(sql, colValues);
				result = resp.rowCount;
			} catch (e) {
				let msg : string = 'Table upsert failed';
				Logger.error(msg);
				Logger.error(e.message);
				throw msg;
			}
		}

		return (result);
	}

	async query(sql : any, params : any = null) : Promise<QueryResult> {
		let result : QueryResult;
		try {
			result = await this.client.query(sql, params);
		} catch (e) {
			let msg : string = 'Table query failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
		return (result);
	}

	async readSingle(id : string) : Promise<any> {
		let result : any = null;

		let query = {
			text: 'select * from ' + this.tableName + ' where id = $1',
			values: [id]
		}

		try {
			result = await this.client.query(query);
			result = result.rows[0];
		} catch (e) {
			let msg : string = 'Table readSingle failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
	
		return (result);
	}

	async deleteSingle(id : string) : Promise<number> {
		let result : number = 0;

		let query = {
			text: 'delete from ' + this.tableName + ' where id = $1',
			values: [id]
		}

		try {
			let resp : QueryArrayResult = await this.client.query(query);
			result = resp.rowCount;
		} catch (e) {
			let msg : string = 'Table deleteSingle failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
		
		return (result);
	}
}