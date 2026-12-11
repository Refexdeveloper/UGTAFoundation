'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeSdg extends Model {
    static associate() {}
  }

  HomeSdg.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      heading: { type: DataTypes.STRING(200), allowNull: false },
      items: { type: DataTypes.TEXT, allowNull: false },
    },
    {
      sequelize,
      modelName: 'HomeSdg',
      tableName: 'home_sdgs',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeSdg;
};
