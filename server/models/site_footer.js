'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class SiteFooter extends Model {
    static associate() {}
  }

  SiteFooter.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      brand_name: { type: DataTypes.STRING(120), allowNull: false },
      tagline: { type: DataTypes.STRING(300), allowNull: false, defaultValue: '' },
      location: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      email: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      phone: { type: DataTypes.STRING(40), allowNull: false, defaultValue: '' },
      legal_name: { type: DataTypes.STRING(200), allowNull: false },
      registration_12a: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      registration_80g: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
    },
    {
      sequelize,
      modelName: 'SiteFooter',
      tableName: 'site_footers',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return SiteFooter;
};
