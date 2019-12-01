// Base class of all database connection classes
import { QueryResult } from 'pg';
import { Client }      from './Client';

export abstract class Connection {
    public abstract close()   : Promise<void>;
    public abstract connect() : Promise<Client>;
    public abstract query(sql : string, params?: any) : Promise<QueryResult>;
}