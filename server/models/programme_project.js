'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ProgrammeProject extends Model {
    static associate(models) {
      ProgrammeProject.belongsTo(models.ProgrammeArea, { foreignKey: 'area_id' });
      ProgrammeProject.hasMany(models.ProgrammeMetric, {
        foreignKey: 'project_id',
        as: 'metrics',
        onDelete: 'CASCADE',
        hooks: true,
      });
      ProgrammeProject.hasMany(models.ProgrammeSdg, {
        foreignKey: 'project_id',
        as: 'sdgs',
        onDelete: 'CASCADE',
        hooks: true,
      });
    }
  }

  ProgrammeProject.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      area_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      title: { type: DataTypes.STRING(200), allowNull: false },
      place: { type: DataTypes.STRING(160), allowNull: false, defaultValue: '' },
      tagline: { type: DataTypes.STRING(300), allowNull: false, defaultValue: '' },
      body: { type: DataTypes.TEXT, allowNull: false },
      icon: { type: DataTypes.STRING(80), allowNull: false, defaultValue: 'ri-leaf-line' },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'ProgrammeProject',
      tableName: 'programme_projects',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ProgrammeProject;
};
