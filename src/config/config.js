import 'dotenv/config';

const config = {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
};

export default {
    development: {
        username: config.username,
        password: config.password,
        database: config.database,
        host: config.host,
        port: config.port,
        dialect: config.dialect,
        dialectOptions: {
            bigNumberStrings: true,
        },
    },
    test: {
        username: config.username,
        password: config.password,
        database: config.database,
        host: config.host,
        port: config.port,
        dialect: config.dialect,
        dialectOptions: {
            bigNumberStrings: true,
        },
    },
    production: {
        username: config.username,
        password: config.password,
        database: config.database,
        host: config.host,
        port: config.port,
        dialect: config.dialect,
        dialectOptions: {
            bigNumberStrings: true,
            ssl:
                process.env.POSTGRES_SSL === 'true'
                    ? {
                          require: true,
                          rejectUnauthorized: false,
                      }
                    : undefined,
        },
    },
};
