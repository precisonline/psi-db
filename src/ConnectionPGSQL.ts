import { Pool }       from 'pg';
import { Config }     from './Config';
import { Connection } from './Connection';
import { Table }      from './Table';
import { Row }        from './Row'; 

export class ConnectionPGSQL implements Connection {
  private pool : Pool;
	private config : Config;

  constructor(config : Config) {
    let params : Object = {
			"host"     : config.host,
			"user"     : config.user,
			"password" : config.pass,
			"port"     : config.port,
			"database" : config.db
		}

    this.pool   = new Pool(params);
		this.config = config;
  }

	async query(sql : any, params : any = null) : Promise<any> {
    let result : any = await this.pool.query(sql, params);
    return (result.rows);
	}

  close() : void {
    this.pool.end();
  }
	
	async begin() : Promise<boolean> {
		let result : boolean = false;
		await this.pool.query('BEGIN');
		result = true;

		return (result);
	}

	async commit() : Promise<boolean> {
		let result : boolean = false;
		await this.pool.query('COMMIT')
		result = true;

		return (result);
	}

	async rollback() : Promise<boolean> {
		let result : boolean = false;
		await this.pool.query('ROLLBACK');
		result = true;
		
		return (result);
	}

  private async loadMetaData(table : Table) : Promise<void> {
		
		let req = {
			text: 'SELECT column_name, data_type, character_maximum_length, is_nullable, is_identity\
			 FROM information_schema.columns WHERE table_catalog = $1 and table_name = $2',
			values: [this.config.db, table.tableName],
			rowMode: ''
		};

		let result : any = await this.pool.query(req);
		let rows = result.rows;
		for(let row of rows) {
			table.cols.push(row['col']);
		}
	}

	async insert(table : Table, row : Row) : Promise<number> {
		let result : number = 0;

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
	
			let resp : any = await this.pool.query(sql, colValues);
			result = resp.rowCount;
		}
		
		return (result);
	}

	async update(table : Table, row : Row) : Promise<number> {
		let result : number = 0;
		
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

			let resp : any = await this.pool.query(sql, colValues);
			result = resp.rowCount;
		}

		return (result);
	}

	async upsert(table : Table, row : Row) : Promise<number> {
		let result : number = 0;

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
	
			let resp : any = await this.pool.query(sql, colValues);
			result = resp.rowCount;
		}

		return (result);
	}

	async readSingle(table : Table, id : string) : Promise<any> {
		let req = {
			text: 'select * from ' + table.tableName + ' where id = $1',
			values: [id]
		}

		let result : any = await this.pool.query(req);
		result = result.rows[0];
	
		return (result);
	}

	async deleteSingle(table : Table, id : string) : Promise<number> {
		let result : number = 0;

		let query = {
			text: 'delete from ' + table.tableName + ' where id = $1',
			values: [id]
		}

		let resp : any = await this.pool.query(query);
		result = resp.rowCount;
		
		return (result);
	}
}