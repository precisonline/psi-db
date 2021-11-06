import { Table } from './Table';
import { Row } from './Row';

export abstract class Connection {
  abstract close() : void;
  
  abstract begin()            : Promise<boolean>;
  abstract commit()           : Promise<boolean>;
  abstract rollback() : Promise<boolean>;
  
  abstract insert(table : Table, row : Row) : Promise<number>;
  abstract update(table : Table, row : Row) : Promise<number>;
  abstract upsert(table : Table, row : Row) : Promise<number>;
  
  abstract query(sql : string, params? : any) : Promise<any>;
  
  abstract readSingle(table : Table, id : string) : Promise<any>;
  abstract deleteSingle(table : Table, id : string) : Promise<number>;
}