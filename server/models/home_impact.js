'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeImpact extends Model {
    static associate() {}
  }

  HomeImpact.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      eyebrow: { type: DataTypes.STRING(120), allowNull: false },
      heading: { type: DataTypes.STRING(300), allowNull: false },
      link_label: { type: DataTypes.STRING(120), allowNull: false },
      link_href: { type: DataTypes.STRING(200), allowNull: false },
    },
    {
      sequelize,
      modelName: 'HomeImpact',
      tableName: 'home_impacts',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeImpact;
};
