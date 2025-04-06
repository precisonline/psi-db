import { Config } from './Config';
import { ConnectionFactory } from './ConnectionFactory';
import { ConnectionPGSQL } from './ConnectionPGSQL';
import { Table } from './Table';
import { Row } from './Row';
import { Connection } from './Connection';

(async () => {

  /**
   * The following configuration sets up the default database connection
   */

  let config : Config = {
    name : 'testing',
    type : 'pg',
    host : '10.1.238.187',
    user : 'testuser',
    pass : '@lway$0n',
    port : '5432',
    db   : 'test'
  }
  
  let conn : Connection = ConnectionFactory.connect(config);

  // Instantiate a new table

  console.log('Opening a table')
  const table : Table = new Table(conn,'test');

  // Read a record from the table

  console.log('Reading a record from the table')
  let result : any = await table.readSingle('1');
  console.log(result);
  
  // Upsert a row into the table - note that 'thing' is not a valid
  // field so it is ignored

  console.log('Adding a row to the table');
  let row : Row = new Row({ 'id':'5', 'name': 'tester', 'thing':'black'});
  await table.upsert(row);

  // Begin a transaction
  
  console.log('Starting a transaction');
  await conn.begin();

  // Now change the 'id' in the row and upsert it again

  console.log('Adding a second row to the table');

  row.set('id','6');
  await table.upsert(row);

  // Now let's delete one of the records we just created

  console.log('Deleting a row from the table');
  await table.deleteSingle('5');

  // Now cancel the transaction
  console.log('Rolling back the transaction');
  await conn.rollback();

  // Now select all rows

  console.log('Selecting all rows from the table');
  result = await table.query('select * from test');
  console.log(result);

  console.log('Adding a second row to the table');

  row.set('id','7');
  await table.upsert(row);

  console.log('Deleting a row from the table');
  await table.deleteSingle('5');

  // Now commit the transaction
  console.log('Committing the transaction');
  await conn.commit();

  // Now select all rows

  console.log('Selecting all rows from the table');
  result = await table.query('select * from test');
  console.log(result);

  // And finally we're done

  console.log('Closing all connections');
  ConnectionFactory.close();
})();