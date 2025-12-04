const { DataTypes } = require('sequelize');
const bd = require('../config/database');

const Servico = bd.define('Servico', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'servicos'
});

module.exports = Servico;