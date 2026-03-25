import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Translation extends Model {
    static associate(models) {
      Translation.belongsTo(models.Card, {
        foreignKey: 'cardId',
        as: 'card',
      });
    }
  }
  Translation.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      translation: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      examples_translation: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Translation',
      tableName: 'translations',
    }
  );
  return Translation;
};
