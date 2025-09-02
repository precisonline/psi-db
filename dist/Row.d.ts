export type RowType = Map<string, any>;
interface CallBack {
    (key: string, value: any): any;
}
export declare class Row {
    private data;
    private orig;
    constructor(data?: RowType | Object | null);
    set(key: string, value: any, which?: string): void;
    get(key?: string, dflt?: any, which?: string): any;
    del(key: string, which?: string): void;
    keys(which?: string): Iterable<string>;
    values(which?: string): Iterable<any>;
    forEach(cb: CallBack): void;
    isChanged(fieldName: string): boolean;
    changedValues(): RowType;
}
export {};
//# sourceMappingURL=Row.d.ts.map