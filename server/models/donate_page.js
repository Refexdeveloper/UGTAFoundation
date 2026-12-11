'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DonatePage extends Model {
    static associate() {}
  }

  DonatePage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      hero: { type: DataTypes.JSON, allowNull: false },
      intro: { type: DataTypes.JSON, allowNull: false },
      direct: { type: DataTypes.JSON, allowNull: false },
      support: { type: DataTypes.JSON, allowNull: false },
    },
    {
      sequelize,
      modelName: 'DonatePage',
      tableName: 'donate_pages',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return DonatePage;
};
