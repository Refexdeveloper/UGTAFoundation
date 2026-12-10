'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class SiteHeader extends Model {
    static associate() {}
  }

  SiteHeader.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      logo_url: { type: DataTypes.STRING(2000), allowNull: false, defaultValue: '' },
    },
    {
      sequelize,
      modelName: 'SiteHeader',
      tableName: 'site_headers',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return SiteHeader;
};
