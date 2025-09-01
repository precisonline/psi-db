import { Pool, PoolClient } from 'pg';
import { Config }     			from './Config';
import { Connection } 			from './Connection';
import { Table }      			from './Table';
import { Row, RowType }     from './Row'; 

export class ConnectionPGSQL implements Connection {
  private pool   : Pool;
	private config : Config;
	private client : PoolClient | null;

  constructor(config : Config) {
    let params : Object = {
			"host"     : config.host,
			"user"     : config.user,
			"password" : config.pass,
			"port"     : config.port,
			"database" : config.db
		}

    this.pool   = new Pool(params);
		this.client = null;
		this.config = config;
  }

	async getPoolClient() : Promise<PoolClient> {
		this.client = await this.pool.connect();
		return (this.client);
	}

	async query(sql : any, params : any = null) : Promise<Array<Row>> {
    let result  : Array<Row> = new Array<Row>;
		let qresult : any = await this.pool.query(sql, params);
		
		for (let thisRow of qresult.rows) {
			var row : Row = new Row(thisRow);
			result.push(row);
		}

    return (result);
	}

  close() : void {
		if (this.client) {
			this.client.release();
		}
    this.pool.end();
  }
	
	async begin() : Promise<boolean> {
		let result : boolean = false;
		try {
			await this.getPoolClient();
			if (this.client) {
				await this.client.query('BEGIN');
				result = true
			}
		} catch (e: any) {
			this.client = null;
		}

		return (result);
	}

	async commit() : Promise<boolean> {
		let result : boolean = false;
		try {
			await this.getPoolClient();
			if (this.client) {
				await this.pool.query('COMMIT')
				this.client.release();
				this.client = null;
				result = true;
			}
		} catch (e: any) {
			throw 'Failed commit: ' + e;
		}
		
		return (result);
	}
	
	async rollback() : Promise<boolean> {
		let result : boolean = false;
		try {
			await this.getPoolClient();
			if (this.client) {
				await this.pool.query('ROLLBACK');
				this.client.release();
				this.client = null;
				result = true;
			}
		} catch (e: any) {
			throw 'Failed rollback: ' + e;
		}
		
		return (result);
	}

  private async loadMetaData(table : Table) : Promise<void> {
		
		let db     : string = this.config.db;
		let schema : string = '';
		let name   : string = '';
		
		const tableNameParts = table.tableName.split('.');
		const tableNamePartsCnt = tableNameParts.length;
		switch (tableNamePartsCnt) {
			case 1:
				[ schema, name]  = ['public', tableNameParts[0]];
				break;
			case 2:
				[ schema, name] = [ tableNameParts[0], tableNameParts[1]];
				break;
			case 3:
				[ db, schema, name] = [ tableNameParts[0], tableNameParts[1], tableNameParts[2]];
				break;
		}
		let req = {
			text: 'SELECT column_name, data_type, character_maximum_length, is_nullable, is_identity\
			 FROM information_schema.columns WHERE table_catalog = $1 and table_schema = $2 and table_name = $3',
			values: [db, schema, name],
			rowMode: ''
		};

		let result : any = await this.pool.query(req);
		let rows = result.rows;
		for(let row of rows) {
			table.cols.push(row['column_name']);
		}
	}

	async insert(table : Table, row : Row) : Promise<number> {
		let result : number = 0;

		try {
			if (this.client === null) {
				await this.getPoolClient();
			}

			if (table.cols.length == 0) {
				await this.loadMetaData(table);
			}

			let colNames  : string[] = [];
			let colValues : string[] = [];
			let colParams : string[] = [];
		
			let colPos : number = 0;
			let col : string;
			let value : any;
	
			row.forEach((value,key) => {
				if (table.cols.includes(key)) {
					row.set(key,value);
					if (row.isChanged(key)) {
						colNames[colPos]  = key;
						colValues[colPos] = row.get(key);
						colParams[colPos] = '$' + (colPos + 1);
						
						colPos++;
					}
				}
			});

			if (colPos > 0) {
				let sql : string;

				sql = 'insert into ' + table.tableName;
				sql += ' (' + colNames.join() + ')';
				sql += ' values (' + colParams.join() + ')';
		
				if (this.client) {
					let resp : any = await this.client.query(sql, colValues);
					result = resp.rowCount;
				}
			}
		} catch (e: any) {
			throw 'Failed insert: ' + e;
		}
	
		return (result);
	}

	async update(table : Table, row : Row) : Promise<number> {
		let result : number = 0;
		
		try {
			if (this.client === null) {
				await this.getPoolClient();
			}

			if (table.cols.length == 0) {
				await this.loadMetaData(table);
			}

			let colNames  : string[]  = [];
			let colValues : string[]  = [];
			let colSets   : string[]  = [];
		
			let colPos : number = 0;
			row.forEach((value,key) => {
				if (table.cols.includes(key)) {
					row.set(key,value);
					if (key != 'id') {
						colPos++;
						colNames[colPos]     = key;
						colValues[colPos]    = value;
						colSets.push(key + ' = $' + (colPos + 1));
					} else {
						if (row.isChanged(key)) {
							colValues[0]         = value;
						}
					}
				}
			});
		
			if (colPos > 0) {
				let sql : string;
				sql  = 'update ' + table.tableName;
				sql += ' set ' + colSets.join();
				sql += ' where id = $1'

				if (this.client) {
					let resp : any = await this.client.query(sql, colValues);
					result = resp.rowCount;
				}
			}
		} catch (e : any) {
			throw 'Failed update: ' + e;
		}

		return (result);
	}

	async upsert(table : Table, row : Row) : Promise<number> {
		let result : number = 0;

		try{
			if (this.client === null) {
				await this.getPoolClient();
			}

			if (table.cols.length == 0) {
				await this.loadMetaData(table);
			}

			let colNames  : string[] = [];
			let colValues : string[] = [];
			let colSets   : string[] = [];
			let colParams : string[] = [];
		
			let colPos : number = 0;
			row.forEach((value,key) => {
				if (table.cols.includes(key)) {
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

				sql = 'insert into ' + table.tableName;
				sql += ' (' + colNames.join() + ')';
				sql += ' values (' + colParams.join() + ')';
				sql += ' on conflict (id) do update set ';
				sql += colSets.join();
		
				if(this.client) {
					let resp : any = await this.client.query(sql, colValues);
					result = resp.rowCount;
				}
			}
		} catch (e: any) {
			throw 'Failed upsert: ' + e;
		}

		return (result);
	}

	async readSingle(table : Table, id : string) : Promise<Row> {
		let req = {
			text: 'select * from ' + table.tableName + ' where id = $1',
			values: [id]
		}

		let result : any = await this.pool.query(req);
		result = new Row({ ...result.rows[0] });
	
		return (result);
	}

	async deleteSingle(table : Table, id : string) : Promise<number> {
		let result : number = 0;

		let query = {
			text: 'delete from ' + table.tableName + ' where id = $1',
			values: [id]
		}

		try {
			await this.getPoolClient();
			if (this.client) {
				let resp : any = await this.client.query(query);
				result = resp.rowCount;
			} else {
				throw 'Unable to procure client from pool';
			}
		} catch (e: any) {
			throw 'Failed deleteSingle: ' + e;
		}
		
		return (result);
	}
}