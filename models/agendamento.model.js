const { DataTypes } = require('sequelize');
const bd = require('../config/database');
const Cliente = require('./cliente.model');
const Servico = require('./servico.model');

const Agendamento = bd.define('Agendamento', {
  horario: {
    type: DataTypes.STRING,
    allowNull: false
  },
  clienteId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Cliente,
      key: 'id'
    }
  },
  servicoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Servico,
      key: 'id'
    }
  }
}, {
  tableName: 'agendamentos'
});

// Definindo as relações
Agendamento.belongsTo(Cliente, { foreignKey: 'clienteId' });
Agendamento.belongsTo(Servico, { foreignKey: 'servicoId' });
Cliente.hasMany(Agendamento, { foreignKey: 'clienteId' });
Servico.hasMany(Agendamento, { foreignKey: 'servicoId' });

module.exports = Agendamento;