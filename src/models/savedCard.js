import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class SavedCard extends Model {
    static associate(models) {
      SavedCard.belongsTo(models.User, { foreignKey: 'userId' });
      SavedCard.belongsTo(models.Card, { foreignKey: 'cardId' });
    }
  }
  SavedCard.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      cardId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'SavedCard',
      tableName: 'savedCards',
    }
  );
  return SavedCard;
};
