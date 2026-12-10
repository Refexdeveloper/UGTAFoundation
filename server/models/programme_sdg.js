'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ProgrammeSdg extends Model {
    static associate(models) {
      ProgrammeSdg.belongsTo(models.ProgrammeProject, { foreignKey: 'project_id' });
    }
  }

  ProgrammeSdg.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      project_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      sdg_id: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'ProgrammeSdg',
      tableName: 'programme_sdgs',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ProgrammeSdg;
};
