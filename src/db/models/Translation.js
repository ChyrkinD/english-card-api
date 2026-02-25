import { DataTypes } from 'sequelize';

import sequelize from '../sequelize.js';

const Translation = sequelize.define('translation', {
    translation: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    examples_translation: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        allowNull: false,
    },
    word_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'words',
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
    card_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'cards',
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
});

export default Translation;
