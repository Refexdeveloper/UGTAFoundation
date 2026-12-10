'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ProgrammeMetric extends Model {
    static associate(models) {
      ProgrammeMetric.belongsTo(models.ProgrammeProject, { foreignKey: 'project_id' });
    }
  }

  ProgrammeMetric.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      project_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      label: { type: DataTypes.STRING(200), allowNull: false },
      prefix: { type: DataTypes.STRING(40), allowNull: false, defaultValue: '' },
      suffix: { type: DataTypes.STRING(40), allowNull: false, defaultValue: '' },
      value_to: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
      display_text: { type: DataTypes.STRING(120), allowNull: false, defaultValue: '' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'ProgrammeMetric',
      tableName: 'programme_metrics',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ProgrammeMetric;
};
