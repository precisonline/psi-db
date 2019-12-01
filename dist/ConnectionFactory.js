"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ConnectionPGSQL_1 = require("./ConnectionPGSQL");
var Logger_1 = require("./Logger");
var ConnectionFactory = /** @class */ (function () {
    function ConnectionFactory() {
    }
    ConnectionFactory.connect = function (config) {
        var result;
        switch (config.type) {
            case 'pg':
                result = new ConnectionPGSQL_1.ConnectionPGSQL(config);
                break;
            default:
                var msg = 'Database type is not supported';
                Logger_1.Logger.error(msg);
                throw msg;
                break;
        }
        return (result);
    };
    return ConnectionFactory;
}());
exports.ConnectionFactory = ConnectionFactory;
//# sourceMappingURL=ConnectionFactory.js.map