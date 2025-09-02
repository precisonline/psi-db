"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Row = void 0;
class Row {
    constructor(data) {
        if (data instanceof Map) {
            this.data = data;
        }
        else if (data instanceof Object) {
            this.data = new Map(Object.entries(data));
        }
        else {
            this.data = new Map();
        }
        this.orig = this.data;
    }
    set(key, value, which = 'data') {
        switch (which) {
            case 'data':
                this.data.set(key, value);
                break;
            case 'orig':
                this.orig.set(key, value);
                break;
            case 'both':
                this.data.set(key, value);
                this.orig.set(key, value);
                break;
            default:
                break;
        }
    }
    get(key = '', dflt = null, which = 'data') {
        let result;
        switch (which) {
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
    del(key, which = 'data') {
        switch (which) {
            case 'data':
                this.data.delete(key);
                break;
            case 'orig':
                this.orig.delete(key);
                break;
        }
    }
    keys(which = 'data') {
        let result;
        switch (which) {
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
    values(which = 'data') {
        let result;
        switch (which) {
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
    forEach(cb) {
        this.data.forEach(cb);
    }
    isChanged(fieldName) {
        return (this.data.get(fieldName) != this.orig.get(fieldName));
    }
    changedValues() {
        let result = new Map();
        for (let name in this.data.values()) {
            let origValue = this.orig.get(name);
            let currValue = this.data.get(name);
            if (origValue !== currValue) {
                result.set(name, currValue);
            }
        }
        return (result);
    }
}
exports.Row = Row;
