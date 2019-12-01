"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
    forEach(cb) {
        this.data.forEach(cb);
    }
    keys() {
        return (this.data.keys());
    }
    values() {
        return (this.data.values());
    }
}
exports.Row = Row;
//# sourceMappingURL=Row.js.map