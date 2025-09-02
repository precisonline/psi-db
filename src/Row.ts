export type RowType = Map<string,any>;

interface CallBack {
    ( key : string, value : any) : any
}

export class Row {
    private data : RowType;
    private orig : RowType;

    constructor(data? : RowType | Object | null) {
        if (data instanceof Map) {
            this.data = <RowType> data;
        } else if (data instanceof Object) {
            this.data = new Map<string,any>(Object.entries(<Object> data));
        } else {
            this.data = new Map<string,any>();
        }

        this.orig = this.data;
    }

    public set(key : string, value : any, which: string = 'data') : void {
        switch (which) {
            case 'data':
                this.data.set(key,value);
                break;
            case 'orig':
                this.orig.set(key,value);
                break;
            case 'both':
                this.data.set(key,value);
                this.orig.set(key,value);
                break;
            default:
                break;
        }
    }

    public get(key : string = '', dflt : any = null, which: string = 'data') : any {
        let result : any;
        switch(which) {
            case 'data':
                result = this.data;
                break;
            case 'orig':
                result = this.orig;
                break;
            default:
                result = new Row();
                break;
        }

        if (key != '') {
            result = result.get(key);
        }

        if (result == null) {
            result = dflt;
        }

        return (result);
    }

    public del(key : string, which: string = 'data') : void {
        switch (which) {
            case 'data':
                this.data.delete(key);
                break;
            case 'orig':
                this.orig.delete(key);
                break;
        }
    }

    public keys(which: string = 'data') : Iterable<string> {
        let result : any;
        switch(which) {
            case 'data':
                result = this.data;
                break;
            case 'orig':
                result = this.orig;
                break;
            default:
                result = new Row();
                break;
        }

        return (result.keys());
    }

    public values(which: string = 'data') : Iterable<any> {
        let result : any;
        switch(which) {
            case 'data':
                result = this.data;
                break;
            case 'orig':
                result = this.orig;
                break;
            default:
                result = new Row();
                break;
        }

        return (result.values());
    }

    public forEach(cb : CallBack) : void {
        this.data.forEach(cb);
    }

    public isChanged(fieldName : string) : boolean {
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