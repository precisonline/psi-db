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
var pg_1 = require("pg");
var ClientPGSQL_1 = require("./ClientPGSQL");
var Connection_1 = require("./Connection");
var Logger_1 = require("./Logger");
var ConnectionPGSQL = /** @class */ (function (_super) {
    __extends(ConnectionPGSQL, _super);
    function ConnectionPGSQL(config) {
        var _this = _super.call(this) || this;
        var params = {
            "user": config.user,
            "host": config.host,
            "database": config.db,
            "password": config.pass,
            "port": config.port
        };
        try {
            _this.pool = new pg_1.Pool(params);
        }
        catch (e) {
            var msg = 'Unable to create pool';
            Logger_1.Logger.error(msg);
            Logger_1.Logger.error(e.message);
            throw msg;
        }
        return _this;
    }
    ConnectionPGSQL.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.pool.end()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    ConnectionPGSQL.prototype.connect = function () {
        return __awaiter(this, void 0, void 0, function () {
            var client, e_1, msg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        client = new ClientPGSQL_1.ClientPGSQL(this.pool);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, client.connect()];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        e_1 = _a.sent();
                        msg = 'Unable to create new client';
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_1.message);
                        throw msg;
                    case 4: return [2 /*return*/, (client)];
                }
            });
        });
    };
    ConnectionPGSQL.prototype.query = function (sql, params) {
        if (params === void 0) { params = null; }
        return __awaiter(this, void 0, void 0, function () {
            var result, e_2, msg;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.pool.query(sql, params)];
                    case 1:
                        result = _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        e_2 = _a.sent();
                        msg = 'Query failed: ' + sql;
                        Logger_1.Logger.error(msg);
                        Logger_1.Logger.error(e_2.message);
                        throw msg;
                    case 3: return [2 /*return*/, (result)];
                }
            });
        });
    };
    return ConnectionPGSQL;
}(Connection_1.Connection));
exports.ConnectionPGSQL = ConnectionPGSQL;
//# sourceMappingURL=ConnectionPGSQL.js.map