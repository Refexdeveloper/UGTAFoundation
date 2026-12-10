'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeHeroImage extends Model {
    static associate() {}
  }

  HomeHeroImage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      alt_text: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      object_position: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'center' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'HomeHeroImage',
      tableName: 'home_hero_images',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeHeroImage;
};
