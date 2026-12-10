'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ProgrammeArea extends Model {
    static associate(models) {
      ProgrammeArea.hasMany(models.ProgrammeProject, {
        foreignKey: 'area_id',
        as: 'projects',
        onDelete: 'CASCADE',
        hooks: true,
      });
    }
  }

  ProgrammeArea.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      slug: { type: DataTypes.STRING(40), allowNull: false, unique: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      icon: { type: DataTypes.STRING(80), allowNull: false, defaultValue: 'ri-leaf-line' },
      lead: { type: DataTypes.STRING(500), allowNull: false, defaultValue: '' },
      summary: { type: DataTypes.TEXT, allowNull: false },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      banner_title: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      banner_body: { type: DataTypes.TEXT, allowNull: false },
      banner_icon: { type: DataTypes.STRING(80), allowNull: false, defaultValue: 'ri-drop-line' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'ProgrammeArea',
      tableName: 'programme_areas',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return ProgrammeArea;
};
