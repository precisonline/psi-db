import winston from 'winston';
const options = {
    format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.colorize(),
            winston.format.label({label: 'psi-db',message: true}),
            winston.format.simple()
    )
}

export let Logger = winston.createLogger({
    "transports": [
        new winston.transports.Console(options)
    ]
});