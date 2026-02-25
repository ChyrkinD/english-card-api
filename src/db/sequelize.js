import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
    dialect: process.env.DB_DIALECT,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    // dialectOptions: {
    //     ssl: true,
    // },
});

export default sequelize;
