import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Topic extends Model {
    static associate(models) {
      if (models.Card) {
        Topic.hasMany(models.Card, {
          foreignKey: 'topicId',
          as: 'topic',
        });
      }
    }
  }
  Topic.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: { msg: 'Topic title cannot be empty.' },
          len: {
            args: [2, 50],
            msg: 'Topic title must be between 2 and 50 characters.',
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'Topic',
      tableName: 'topics',
    }
  );
  return Topic;
};
