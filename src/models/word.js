import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Word extends Model {
    static associate(models) {
      Word.belongsTo(models.Card, {
        foreignKey: 'cardId',
        as: 'card',
      });
    }
  }
  Word.init(
    {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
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
    },
    {
      sequelize,
      modelName: 'Word',
      tableName: 'words',
    }
  );
  return Word;
};
