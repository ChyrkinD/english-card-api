import { DataTypes } from 'sequelize';

import sequelize from '../sequelize.js';

const Word = sequelize.define('word', {
    term: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    transcription: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    examples: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        allowNull: false,
    },
    audio_file: {
        type: DataTypes.STRING,
        allowNull: false,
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

export default Word;
