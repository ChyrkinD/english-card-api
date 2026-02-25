import sequelize from './sequelize.js';
import './assosiations.js';

const connectonDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // await sequelize.sync({ alter: true });
        console.log('All table created/updated.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        throw error;
    }
};

export default connectonDatabase;
