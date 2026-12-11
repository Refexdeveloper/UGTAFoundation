'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AboutPage extends Model {
    static associate() {}
  }

  AboutPage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      hero: { type: DataTypes.JSON, allowNull: false },
      story: { type: DataTypes.JSON, allowNull: false },
      vision: { type: DataTypes.JSON, allowNull: false },
      mission: { type: DataTypes.JSON, allowNull: false },
      values: { type: DataTypes.JSON, allowNull: false },
      details: { type: DataTypes.JSON, allowNull: false },
    },
    {
      sequelize,
      modelName: 'AboutPage',
      tableName: 'about_pages',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return AboutPage;
};
