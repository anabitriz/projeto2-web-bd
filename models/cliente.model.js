const { DataTypes } = require('sequelize');
const bd = require('../config/database');

const Cliente = bd.define('Cliente', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'clientes'
});

module.exports = Cliente;