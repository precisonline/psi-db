import { QueryArrayResult }  from 'pg';
import { Connection }        from './Connection';
import { Row }               from './Row';

let tableCache = new Map<string,Table>();
export class Table {
  
  private conn       : Connection;
  public  tableName  : string;
  public  cols       : string[];

  static async open(conn: Connection, tableName : string) : Promise<Table> {
    let result : Table | undefined = tableCache.get(tableName);
    if (!result) {
      result = new Table(conn, tableName);
    }

    return (result);
  }
  
  constructor(conn : Connection,tableName : string) {
    this.conn      = conn;
    this.tableName = tableName;
    this.cols      = [];
  }

  public async close() : Promise<void> {
    this.conn.close();
  }

  public async insert(row : Row) : Promise<number> {
    return (await this.conn.insert(this, row));
  }

  public async update(row : Row) : Promise<number> {
    return (await this.conn.update(this, row));
  }

  public async upsert(row : Row) : Promise<number> {
    return (await this.conn.upsert(this, row));
  }
 

  public async readSingle(id : string) : Promise<any> {
    return (await this.conn.readSingle(this, id));
  }

  public async deleteSingle(id : string) : Promise<number> {
    return (await this.conn.deleteSingle(this, id));
  };

  public async query(sql : string, params?: any) : Promise<QueryArrayResult> {
    return (await this.conn.query(sql, params));
  }
}