export type RowType = Map<string, any>;
interface CallBack {
    (key: string, value: any): any;
}
export declare class Row {
    private data;
    private orig;
    constructor(data?: RowType | Object | null);
    set(key: string, value: any): void;
    get(key?: string, dflt?: any): any;
    del(key: string): void;
    forEach(cb: CallBack): void;
    keys(): Iterable<string>;
    values(): Iterable<any>;
    isChanged(fieldName: string): boolean;
    changedValues(): RowType;
}
export {};
//# sourceMappingURL=Row.d.ts.map