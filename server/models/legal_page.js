'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class LegalPage extends Model {
    static associate() {}
  }

  LegalPage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      slug: { type: DataTypes.STRING(20), allowNull: false, unique: true },
      hero: { type: DataTypes.JSON, allowNull: false },
      body: { type: DataTypes.JSON, allowNull: false },
    },
    {
      sequelize,
      modelName: 'LegalPage',
      tableName: 'legal_pages',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return LegalPage;
};
