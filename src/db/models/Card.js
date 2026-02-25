import { DataTypes } from 'sequelize';

import sequelize from '../sequelize.js';

const Card = sequelize.define('card', {
    card_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: false,
    },
    topic_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'topics',
            key: 'id',
        },
    },
});

//Card.sync();

export default Card;
