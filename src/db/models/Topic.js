import { DataTypes } from 'sequelize';

import sequelize from '../sequelize.js';

const Topic = sequelize.define('topic', {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
            msg: 'Topic with this title already exists.',
        },
        validate: {
            notEmpty: { msg: 'Topic title cannot be empty.' },
            len: {
                args: [2, 50],
                msg: 'Topic title must be between 2 and 50 characters.',
            },
        },
    },
});

export default Topic;
