'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ReportPage extends Model {
    static associate() {}
  }

  ReportPage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      hero: { type: DataTypes.JSON, allowNull: false },
      intro: { type: DataTypes.JSON, allowNull: false },
      documents: { type: DataTypes.JSON, allowNull: false },
    },
    {
      sequelize,
      modelName: 'ReportPage',
      tableName: 'report_pages',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ReportPage;
};
