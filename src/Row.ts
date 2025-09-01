export type RowType = Map<string,any>;

interface CallBack {
    ( key : string, value : any) : any
}

export class Row {
    private data : RowType;
    private orig : RowType;

    constructor(data : RowType | Object | null = new Map<string,any>()) {
        if (data instanceof Map) {
            this.data = <RowType> data;
        } else if (data instanceof Object) {
            this.data = new Map<string,any>(Object.entries(<Object> data));
        } else {
            this.data = new Map<string,any>();
        }

        this.orig = this.data;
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

    public del(key : string) {
        this.data.delete(key);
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

    public isChanged(fieldName : string) : boolean {
        let result : boolean;
        return (this.data.get(fieldName) != this.orig.get(fieldName));
    }
    
    public changedValues() : RowType {
        let result : RowType = new Map<string,any>();
        for (let name in this.data.values()) {
            let origValue : any = this.orig.get(name);
            let currValue : any = this.data.get(name);
            if (origValue !== currValue) {
                result.set(name,currValue);
            }
        }

        return(result);
    }
}