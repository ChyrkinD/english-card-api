import { DataTypes } from 'sequelize';

import sequelize from '../sequelize.js';
import { emailRegex } from '../../constants/validationConstants.js';

const User = sequelize.define('user', {
    username: {
        type: DataTypes.STRING,
        defaultValue: 'user',
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
            args: true,
            msg: 'Account with this email already exist',
        },
        validate: {
            is: emailRegex,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    token: {
        type: DataTypes.STRING,
        defaultValue: null,
    },
});

export default User;
