'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ContactPage extends Model {
    static associate() {}
  }

  ContactPage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      hero: { type: DataTypes.JSON, allowNull: false },
      details: { type: DataTypes.JSON, allowNull: false },
    },
    {
      sequelize,
      modelName: 'ContactPage',
      tableName: 'contact_pages',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ContactPage;
};
