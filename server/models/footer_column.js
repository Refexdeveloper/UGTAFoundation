'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class FooterColumn extends Model {
    static associate(models) {
      FooterColumn.hasMany(models.FooterLink, {
        foreignKey: 'column_id',
        as: 'links',
        onDelete: 'CASCADE',
        hooks: true,
      });
    }
  }

  FooterColumn.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      title: { type: DataTypes.STRING(80), allowNull: false },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'FooterColumn',
      tableName: 'footer_columns',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return FooterColumn;
};
