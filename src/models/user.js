import { Model } from 'sequelize';
import { emailRegex } from '../constants/validationConstants.js';

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      if (models.SavedCard) {
        User.belongsToMany(models.Card, {
          through: models.SavedCard,
          foreignKey: 'userId',
          otherKey: 'cardId',
          as: 'savedCards',
        });
      }
    }
  }
  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      avatar: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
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
      verify: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
    }
  );
  return User;
};
