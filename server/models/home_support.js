'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeSupport extends Model {
    static associate() {}
  }

  HomeSupport.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      eyebrow: { type: DataTypes.STRING(120), allowNull: false },
      heading: { type: DataTypes.STRING(200), allowNull: false },
      cta_label: { type: DataTypes.STRING(80), allowNull: false },
      cta_link: { type: DataTypes.STRING(200), allowNull: false },
    },
    {
      sequelize,
      modelName: 'HomeSupport',
      tableName: 'home_supports',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeSupport;
};
