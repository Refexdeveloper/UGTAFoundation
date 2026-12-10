'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeCta extends Model {
    static associate() {}
  }

  HomeCta.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      heading: { type: DataTypes.STRING(300), allowNull: false },
      body: { type: DataTypes.TEXT, allowNull: false },
      primary_label: { type: DataTypes.STRING(80), allowNull: false },
      primary_link: { type: DataTypes.STRING(200), allowNull: false },
      secondary_label: { type: DataTypes.STRING(80), allowNull: false },
      secondary_link: { type: DataTypes.STRING(200), allowNull: false },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      object_position: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'center' },
    },
    {
      sequelize,
      modelName: 'HomeCta',
      tableName: 'home_ctas',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeCta;
};
