'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MailSetting extends Model {
    static associate() {}
  }

  MailSetting.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      host: { type: DataTypes.STRING(255), allowNull: false, defaultValue: '' },
      port: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 587 },
      secure: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      username: { type: DataTypes.STRING(255), allowNull: false, defaultValue: '' },
      password: { type: DataTypes.STRING(500), allowNull: false, defaultValue: '' },
      from_name: { type: DataTypes.STRING(120), allowNull: false, defaultValue: 'UGTA Foundation' },
      from_email: { type: DataTypes.STRING(255), allowNull: false, defaultValue: '' },
      notify_email: { type: DataTypes.STRING(255), allowNull: false, defaultValue: 'info@ugtafoundation.org' },
    },
    {
      sequelize,
      modelName: 'MailSetting',
      tableName: 'mail_settings',
      createdAt: 'created_at',
      updatedAt: 'modified_at',
    }
  );

  return MailSetting;
};
