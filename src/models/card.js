import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Card extends Model {
    static associate(models) {
      if (models.User && models.SavedCard) {
        Card.belongsToMany(models.User, {
          through: models.SavedCard,
          foreignKey: 'cardId',
          otherKey: 'userId',
          as: 'usersWhoSaved',
        });
      }

      Card.belongsTo(models.Topic, {
        foreignKey: 'topicId',
        as: 'topic',
      });

      Card.hasOne(models.Word, {
        foreignKey: 'cardId',
        as: 'word',
        onDelete: 'CASCADE',
      });

      Card.hasOne(models.Translation, {
        foreignKey: 'cardId',
        as: 'translation',
        onDelete: 'CASCADE',
      });
    }
  }
  Card.init(
    {
      card_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: false,
      },
    },
    {
      sequelize,
      modelName: 'Card',
      tableName: 'cards',
    }
  );
  return Card;
};
