"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConnectionPGSQL_1 = require("./ConnectionPGSQL");
const Logger_1 = require("./Logger");
class ConnectionFactory {
    static connect(config) {
        let result;
        switch (config.type) {
            case 'pg':
                result = new ConnectionPGSQL_1.ConnectionPGSQL(config);
                break;
            default:
                let msg = 'Database type is not supported';
                Logger_1.Logger.error(msg);
                throw msg;
                break;
        }
        return (result);
    }
}
exports.ConnectionFactory = ConnectionFactory;
//# sourceMappingURL=ConnectionFactory.js.map