import * as DB from '.';

let config : DB.Config = {
	'type' : 'pg',
	'host' : 'pgsqla.precisonline.com',
	'user' : 'prom',
	'pass' : '@lway$0n',
	'db'   : 'prometheus',
	'port' : '5432'
}

async function main() {
	let db           : DB.Connection | undefined;
	let client       : DB.Client | undefined;
	
	try {
		db = DB.ConnectionFactory.connect(config);
		
		let result = await db.query('select * from login');
		DB.Logger.info('--query');
		DB.Logger.info(result.rows);

		client = await db.connect();
		
		DB.Logger.info('begin = ' + await client.begin());
		let row : DB.Row = new DB.Row({
			id: '2',
			name: 'test guy',
			addr1: 'test address',
			addr3: 'test address3'
		});

		let table : DB.Table = await client.open('login');
		let iresult : number = await table.insert(row);
		DB.Logger.info('---insert - result = ' + iresult);

		row.set('city','Longmont');
		let uresult : number = await table.update(row);
		DB.Logger.info('---update - result = ' + uresult);
		
		row.set('city','Denver');
		let upresult : number = await table.upsert(row);
		DB.Logger.info('---upsert - result = ' + upresult);
		
		let rec : DB.Row = await table.readSingle('2');
		DB.Logger.info('---read: ' + rec);
		
		let dresult = await table.deleteSingle('2');
		DB.Logger.info('---delete - result = ' + dresult);

		DB.Logger.info('rollback = ' + await client.rollback());

	} catch (e) {
	} finally {
		if (client) {
			DB.Logger.info('--closing client');
			client.close();
		}
		
		if (db) {
			DB.Logger.info('--closing db');
			await db.close();
			DB.Logger.info('--closed');	
		}
	}
}

main();
