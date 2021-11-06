import { QueryArrayResult }  from 'pg';
import { Connection }        from './Connection';
import { ConnectionFactory } from './ConnectionFactory';
import { Row }               from './Row';

export class Table {
  
  private conn       : Connection;
  public  tableName  : string;
  public  cols       : string[];
  
  constructor (tableName : string) {
    this.tableName = tableName;
    this.cols      = [];

    this.conn      = ConnectionFactory.connect(tableName);
  }

  public async close() : Promise<void> {
    this.conn.close();
  }

  public async begin() : Promise<boolean> {
    return (await this.conn.begin());
  }

  public async commit() : Promise<boolean> {
    return (await this.conn.commit());
  }

  public async rollback() : Promise<boolean> {
    return (await this.conn.rollback());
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