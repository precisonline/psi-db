"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = __importDefault(require("winston"));
const options = {
    format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.colorize(), winston_1.default.format.label({ label: 'psi-db', message: true }), winston_1.default.format.simple())
};
exports.Logger = winston_1.default.createLogger({
    "transports": [
        new winston_1.default.transports.Console(options)
    ]
});
//# sourceMappingURL=Logger.js.map