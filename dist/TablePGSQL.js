"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var Table_1 = require("./Table");
var Logger_1 = require("./Logger");
var TablePGSQL = /** @class */ (function (_super) {
    __extends(TablePGSQL, _super);
    function TablePGSQL(client, tableName) {
        var _this = _super.call(this) || this;
        _this.client = client;
        _this.tableName = tableName;
        _this.cols = [];
        return _this;
    }
    TablePGSQL.prototype.init = function () {
        return __awaiter(this, void 0, void 0, function () {
            var query, result, rows, _i, rows_1, row, e_1, msg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = {
                            text: 'select get_columns($1) as col',
                            values: [this.tableName],
                            rowMode: ''
                        };
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.client.query(query)];
                    case 2:
                        result = _a.sent();
                        rows = result.rows;
                        for (_i = 0, rows_1 = rows; _i < rows_1.length; _i++) {
                            row = rows_1[_i];
                            this.cols.push(row['col']);
                        }
                        return [3 /*break*/, 4];
                    case 3:
                        e_1 = _a.sent();
                        msg = 'Table query failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_1.message);
                        throw msg;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    TablePGSQL.prototype.insert = function (row) {
        return __awaiter(this, void 0, void 0, function () {
            var result, colNames, colValues, colParams, colPos, col, value, sql, resp, e_2, msg;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        result = 0;
                        colNames = [];
                        colValues = [];
                        colParams = [];
                        colPos = 0;
                        row.forEach(function (value, key) {
                            if (_this.cols.includes(key)) {
                                colNames[colPos] = key;
                                colValues[colPos] = row.get(key);
                                colParams[colPos] = '$' + (colPos + 1);
                                colPos++;
                            }
                        });
                        if (!(colPos > 0)) return [3 /*break*/, 4];
                        sql = void 0;
                        sql = 'insert into ' + this.tableName;
                        sql += ' (' + colNames.join() + ')';
                        sql += ' values (' + colParams.join() + ')';
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.client.query(sql, colValues)];
                    case 2:
                        resp = _a.sent();
                        result = resp.rowCount;
                        return [3 /*break*/, 4];
                    case 3:
                        e_2 = _a.sent();
                        msg = 'Table insert failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_2.message);
                        throw msg;
                    case 4: return [2 /*return*/, (result)];
                }
            });
        });
    };
    TablePGSQL.prototype.update = function (row) {
        return __awaiter(this, void 0, void 0, function () {
            var result, colNames, colValues, colSets, colPos, sql, resp, e_3, msg;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        result = 0;
                        colNames = [];
                        colValues = [];
                        colSets = [];
                        colPos = 0;
                        row.forEach(function (value, key) {
                            if (_this.cols.includes(key)) {
                                if (key != 'id') {
                                    colPos++;
                                    colNames[colPos] = key;
                                    colValues[colPos] = value;
                                    colSets.push(key + ' = $' + (colPos + 1));
                                }
                                else {
                                    colValues[0] = value;
                                }
                            }
                        });
                        if (!(colPos > 0)) return [3 /*break*/, 4];
                        sql = void 0;
                        sql = 'update ' + this.tableName;
                        sql += ' set ' + colSets.join();
                        sql += ' where id = $1';
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.client.query(sql, colValues)];
                    case 2:
                        resp = _a.sent();
                        result = resp.rowCount;
                        return [3 /*break*/, 4];
                    case 3:
                        e_3 = _a.sent();
                        msg = 'Table update failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_3.message);
                        throw msg;
                    case 4: return [2 /*return*/, (result)];
                }
            });
        });
    };
    TablePGSQL.prototype.upsert = function (row) {
        return __awaiter(this, void 0, void 0, function () {
            var result, colNames, colValues, colSets, colParams, colPos, sql, resp, e_4, msg;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        result = 0;
                        colNames = [];
                        colValues = [];
                        colSets = [];
                        colParams = [];
                        colPos = 0;
                        row.forEach(function (value, key) {
                            if (_this.cols.includes(key)) {
                                colNames[colPos] = key;
                                colValues[colPos] = value;
                                colParams[colPos] = '$' + (colPos + 1);
                                if (key != 'id') {
                                    colSets.push(key + ' = $' + (colPos + 1));
                                }
                                colPos++;
                            }
                        });
                        if (!(colPos > 0)) return [3 /*break*/, 4];
                        sql = void 0;
                        sql = 'insert into ' + this.tableName;
                        sql += ' (' + colNames.join() + ')';
                        sql += ' values (' + colParams.join() + ')';
                        sql += ' on conflict (id) do update set ';
                        sql += colSets.join();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.client.query(sql, colValues)];
                    case 2:
                        resp = _a.sent();
                        result = resp.rowCount;
                        return [3 /*break*/, 4];
                    case 3:
                        e_4 = _a.sent();
                        msg = 'Table upsert failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_4.message);
                        throw msg;
                    case 4: return [2 /*return*/, (result)];
                }
            });
        });
    };
    TablePGSQL.prototype.query = function (sql, params) {
        if (params === void 0) { params = null; }
        return __awaiter(this, void 0, void 0, function () {
            var result, e_5, msg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.client.query(sql, params)];
                    case 1:
                        result = _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        e_5 = _a.sent();
                        msg = 'Table query failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_5.message);
                        throw msg;
                    case 3: return [2 /*return*/, (result)];
                }
            });
        });
    };
    TablePGSQL.prototype.readSingle = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var result, query, e_6, msg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        result = null;
                        query = {
                            text: 'select * from ' + this.tableName + ' where id = $1',
                            values: [id]
                        };
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.client.query(query)];
                    case 2:
                        result = _a.sent();
                        result = result.rows[0];
                        return [3 /*break*/, 4];
                    case 3:
                        e_6 = _a.sent();
                        msg = 'Table readSingle failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_6.message);
                        throw msg;
                    case 4: return [2 /*return*/, (result)];
                }
            });
        });
    };
    TablePGSQL.prototype.deleteSingle = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var result, query, resp, e_7, msg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        result = 0;
                        query = {
                            text: 'delete from ' + this.tableName + ' where id = $1',
                            values: [id]
                        };
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.client.query(query)];
                    case 2:
                        resp = _a.sent();
                        result = resp.rowCount;
                        return [3 /*break*/, 4];
                    case 3:
                        e_7 = _a.sent();
                        msg = 'Table deleteSingle failed';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_7.message);
                        throw msg;
                    case 4: return [2 /*return*/, (result)];
                }
            });
        });
    };
    return TablePGSQL;
}(Table_1.Table));
exports.TablePGSQL = TablePGSQL;
//# sourceMappingURL=TablePGSQL.js.map