'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeHero extends Model {
    static associate() {}
  }

  HomeHero.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      eyebrow: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      title: { type: DataTypes.STRING(200), allowNull: false },
      subtitle: { type: DataTypes.STRING(300), allowNull: false, defaultValue: '' },
      description: { type: DataTypes.TEXT, allowNull: false },
      primary_cta_label: { type: DataTypes.STRING(80), allowNull: false },
      primary_cta_link: { type: DataTypes.STRING(200), allowNull: false },
      secondary_cta_label: { type: DataTypes.STRING(80), allowNull: false },
      secondary_cta_link: { type: DataTypes.STRING(200), allowNull: false },
    },
    {
      sequelize,
      modelName: 'HomeHero',
      tableName: 'home_heroes',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeHero;
};
