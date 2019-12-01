type RowType = Map<string,any>;

interface CallBack {
    ( key : string, value : any) : any
}

export class Row {
    private data : RowType;

    constructor(data : RowType | Object | null = new Map<string,any>()) {
        if (data instanceof Map) {
            this.data = <RowType> data;
        } else if (data instanceof Object) {
            this.data = new Map<string,any>(Object.entries(<Object> data));
        } else {
            this.data = new Map<string,any>();
        }
    }

    public set(key : string, value : any) : void {
        this.data.set(key,value);
    }

    public get(key : string = '', dflt : any = null) {
        let result : any;

        if (key == '') {
            result = this.data;
        } else {
            result = this.data.get(key);
        }

        if (result == null) {
            result = dflt;
        }

        return (result);
    }

    public forEach(cb : CallBack) : void {
        this.data.forEach(cb);
    }

    public keys() : Iterable<string> {
        return (this.data.keys());
    }

    public values() : Iterable<any> {
        return (this.data.values());
    }
}