"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Row = void 0;
class Row {
    constructor(data = new Map()) {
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
    set(key, value) {
        this.data.set(key, value);
    }
    get(key = '', dflt = null) {
        let result;
        if (key == '') {
            result = this.data;
        }
        else {
            result = this.data.get(key);
        }
        if (result == null) {
            result = dflt;
        }
        return (result);
    }
    del(key) {
        this.data.delete(key);
    }
    forEach(cb) {
        this.data.forEach(cb);
    }
    keys() {
        return (this.data.keys());
    }
    values() {
        return (this.data.values());
    }
    isChanged(fieldName) {
        let result;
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
