'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class HomeAbout extends Model {
    static associate() {}
  }

  HomeAbout.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      eyebrow: { type: DataTypes.STRING(120), allowNull: false },
      heading: { type: DataTypes.STRING(300), allowNull: false },
      body: { type: DataTypes.TEXT, allowNull: false },
      supporting: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
      cta_label: { type: DataTypes.STRING(80), allowNull: false },
      cta_link: { type: DataTypes.STRING(200), allowNull: false },
    },
    {
      sequelize,
      modelName: 'HomeAbout',
      tableName: 'home_abouts',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return HomeAbout;
};
