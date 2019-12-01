import { Pool, QueryResult } from 'pg';
import { ClientPGSQL } from './ClientPGSQL';
import { Config } from './Config';
import { Connection } from './Connection';
import { Logger } from './Logger';

export class ConnectionPGSQL extends Connection {
	private pool : Pool;

	constructor(config : Config) {
		super();
		let params : Object = {
			"user"     : config.user,
			"host"     : config.host,
			"database" : config.db,
			"password" : config.pass,
			"port"     : config.port
		}

		try {
			this.pool = new Pool(params);
		} catch (e) {
			let msg : string = 'Unable to create pool';
			Logger.error(msg);
			Logger.error(e.message);

			throw msg;
		}
	}

	async close() : Promise<void> {
		await this.pool.end();
	}

	async connect() : Promise<ClientPGSQL> {
		let client : ClientPGSQL = new ClientPGSQL(this.pool);
		try {
			await client.connect();
		} catch (e) {
			let msg : string = 'Unable to create new client';
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
		return (client);
	}

	async query(sql : any, params : any = null) : Promise<QueryResult> {
		let result : QueryResult;
		try {
			result = await this.pool.query(sql, params);
		} catch (e) {
			let msg : string = 'Query failed: ' + sql;
			Logger.error(msg);
			Logger.error(e.message);
			throw msg;
		}
		return (result);
	}
}