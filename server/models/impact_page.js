'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ImpactPage extends Model {
    static associate() {}
  }

  ImpactPage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      hero: { type: DataTypes.JSON, allowNull: false },
      glance: { type: DataTypes.JSON, allowNull: false },
      figures: { type: DataTypes.JSON, allowNull: false },
      sdgs: { type: DataTypes.JSON, allowNull: false },
    },
    {
      sequelize,
      modelName: 'ImpactPage',
      tableName: 'impact_pages',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ImpactPage;
};
