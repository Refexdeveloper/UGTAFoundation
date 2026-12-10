'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeProgrammeSection extends Model {
    static associate() {}
  }

  HomeProgrammeSection.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      eyebrow: { type: DataTypes.STRING(120), allowNull: false },
      heading: { type: DataTypes.STRING(200), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: false },
    },
    {
      sequelize,
      modelName: 'HomeProgrammeSection',
      tableName: 'home_programme_sections',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeProgrammeSection;
};
