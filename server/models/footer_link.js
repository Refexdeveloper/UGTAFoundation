'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class FooterLink extends Model {
    static associate(models) {
      FooterLink.belongsTo(models.FooterColumn, { foreignKey: 'column_id' });
    }
  }

  FooterLink.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      column_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      label: { type: DataTypes.STRING(120), allowNull: false },
      href: { type: DataTypes.STRING(300), allowNull: false },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'FooterLink',
      tableName: 'footer_links',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return FooterLink;
};
