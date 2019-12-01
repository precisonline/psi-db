import { Pool, PoolClient, QueryArrayResult } from 'pg';
import { Client }                             from './Client';
import { Table }                              from './Table';
import { TablePGSQL }                         from './TablePGSQL';
import { Logger } from './Logger';

export class ClientPGSQL extends Client {
	private pool    : Pool;
	private client! : PoolClient;

	constructor(pool : Pool) {
		super();
		this.pool   = pool;
	}

	async connect() : Promise<void> {
		try {
			this.client = await this.pool.connect();
		} catch (e) {
			let msg : string = 'Client connect failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
	}

	close() : void {
		this.client.release();
	}

	async begin() : Promise<boolean> {
		let result : boolean = false;
		try {
			await this.client.query('BEGIN');
			result = true;
		} catch (e) {
			let msg : string = 'BEGIN failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}

		return (result);
	}

	async commit() : Promise<boolean> {
		let result : boolean = false;
		try {
			await this.client.query('COMMIT')
			result = true;
		} catch (e) {
			let msg : string = 'Commit failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
		
		return (result);
	}

	async rollback() : Promise<boolean> {
		let result : boolean = false;
		try {
			await this.client.query('ROLLBACK');
			result = true;
		} catch (e) {
			let msg : string = 'ROLLBACK failed';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
		
		return (result);
	}

	async query(sql : any, params : any = null) : Promise<QueryArrayResult> {
		let result : Promise<QueryArrayResult>;
		try {
			result = this.client.query(sql, params);
		} catch (e) {
			let msg : string = 'Client query failed - ' + sql;
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}

		return (result);
	}

	async open(tableName : string) : Promise<Table> {
		let table : Table;
		try {
			table = new TablePGSQL(this, tableName);
			await table.init();
		} catch (e) {
			let msg : string = 'Client open failed on table "' + tableName + '"';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}

		return (table);
	}
}