'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeSupportCard extends Model {
    static associate() {}
  }

  HomeSupportCard.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      copy: { type: DataTypes.TEXT, allowNull: false },
      link: { type: DataTypes.STRING(200), allowNull: false },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      object_position: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'center' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'HomeSupportCard',
      tableName: 'home_support_cards',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeSupportCard;
};
