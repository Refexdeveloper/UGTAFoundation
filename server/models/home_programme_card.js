'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeProgrammeCard extends Model {
    static associate() {}
  }

  HomeProgrammeCard.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      slug: { type: DataTypes.STRING(80), allowNull: false },
      title: { type: DataTypes.STRING(160), allowNull: false },
      summary: { type: DataTypes.TEXT, allowNull: false },
      image_url: { type: DataTypes.TEXT, allowNull: false },
      object_position: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'center' },
      sort_order: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: 'HomeProgrammeCard',
      tableName: 'home_programme_cards',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeProgrammeCard;
};
