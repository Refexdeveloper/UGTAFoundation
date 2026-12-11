'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Donation extends Model {
    static associate() {}
  }

  Donation.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      amount: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      name: { type: DataTypes.STRING(100), allowNull: false },
      email: { type: DataTypes.STRING(200), allowNull: false },
      phone: { type: DataTypes.STRING(20), allowNull: false },
      dob: { type: DataTypes.DATEONLY, allowNull: true },
      pan: { type: DataTypes.STRING(10), allowNull: true },
      country: { type: DataTypes.STRING(40), allowNull: false },
      state: { type: DataTypes.STRING(80), allowNull: false },
      city: { type: DataTypes.STRING(80), allowNull: false },
      address: { type: DataTypes.STRING(300), allowNull: false },
      pincode: { type: DataTypes.STRING(6), allowNull: false },
      consent: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    {
      sequelize,
      modelName: 'Donation',
      tableName: 'donations',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return Donation;
};
