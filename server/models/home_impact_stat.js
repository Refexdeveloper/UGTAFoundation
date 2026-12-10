'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeImpactStat extends Model {
    static associate() {}
  }

  HomeImpactStat.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      value: { type: DataTypes.STRING(80), allowNull: false },
      label: { type: DataTypes.STRING(200), allowNull: false },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'HomeImpactStat',
      tableName: 'home_impact_stats',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeImpactStat;
};
