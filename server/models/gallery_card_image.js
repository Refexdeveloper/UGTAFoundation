'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GalleryCardImage extends Model {
    static associate(models) {
      GalleryCardImage.belongsTo(models.GalleryCard, { foreignKey: 'card_id' });
    }
  }

  GalleryCardImage.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      card_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      alt_text: { type: DataTypes.STRING(200), allowNull: false, defaultValue: '' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'GalleryCardImage',
      tableName: 'gallery_card_images',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return GalleryCardImage;
};
