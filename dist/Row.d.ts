declare type RowType = Map<string, any>;
interface CallBack {
    (key: string, value: any): any;
}
export declare class Row {
    private data;
    constructor(data?: RowType | Object | null);
    set(key: string, value: any): void;
    get(key?: string, dflt?: any): any;
    forEach(cb: CallBack): void;
    keys(): Iterable<string>;
    values(): Iterable<any>;
}
export {};
