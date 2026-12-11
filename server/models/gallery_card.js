'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GalleryCard extends Model {
    static associate(models) {
      GalleryCard.hasMany(models.GalleryCardImage, {
        foreignKey: 'card_id',
        as: 'images',
        onDelete: 'CASCADE',
        hooks: true,
      });
    }
  }

  GalleryCard.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      caption: { type: DataTypes.STRING(400), allowNull: false, defaultValue: '' },
      area: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'sustainability' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'GalleryCard',
      tableName: 'gallery_cards',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return GalleryCard;
};
