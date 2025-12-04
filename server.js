
const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const port = 3000;

const Servico = require('./models/servico.model');
const Cliente = require('./models/cliente.model');
const Agendamento = require('./models/agendamento.model');


const bd = require('./config/database');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');


app.get("/", (req, res) => {
  res.render("inicio");
});


// SERVIÇOS
app.get("/servicos", async (req, res) => {
  try {
    let servicos = await Servico.findAll({ raw: true });
    res.render('listarServicos', { servicos });
  } 
  catch (error) {
    console.error('Erro ao listar serviços', error);
    res.status(500).send('Erro ao listar serviços.');
  }
});

// criar
app.post("/servicos/criar", async (req, res) => {
  try {
    await Servico.create({ nome: req.body.nome });
    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao criar serviço:", error);
    res.status(500).send("Erro ao criar serviço.");
  }
});

// detalhar
app.get("/servicos/:id", async (req, res) => {
  try {
    const servicoDetalhar = await Servico.findByPk(req.params.id, { raw: true });
    res.render("detalharServico", { servico: servicoDetalhar });
  } catch (error) {
    console.error("Erro ao detalhar serviço:", error);
    res.status(500).send("Erro ao detalhar serviço.");
  }
});

// editar
app.get("/servicos/editar/:id", async (req, res) => {
  try {
    const servicoEditar = await Servico.findByPk(req.params.id, { raw: true });
    res.render("editarServico", { servico: servicoEditar });
  } catch (error) {
    console.error("Erro ao buscar serviço para edição:", error);
    res.status(500).send("Erro ao buscar serviço para edição.");
  }
});

// atualizar
app.post("/servicos/:id", async (req, res) => {
  try {
    let servicoAtualizar = await Servico.findByPk(req.params.id);
    servicoAtualizar.nome = req.body.nome;
    await servicoAtualizar.save();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao atualizar serviço:", error);
    res.status(500).send("Erro ao atualizar serviço.");
  }
});

// remover
app.get("/servicos/remover/:id", async (req, res) => {
  try {
    const servicoExcluir = await Servico.findByPk(req.params.id);
    await servicoExcluir.destroy();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao excluir serviço:", error);
    res.status(500).send("Erro interno ao excluir serviço!");
  }
});



// CLIENTES
app.get("/clientes", async (req, res) => {
  try {
    const clientes = await Cliente.findAll({ raw: true });
    res.render("listarClientes", { clientes });
  } catch (error) {
    console.error("Erro ao listar clientes:", error);
    res.status(500).send("Erro ao listar clientes.");
  }
});


app.post("/clientes/criar", async (req, res) => {
  try {
    await Cliente.create({
      nome: req.body.nome,
      telefone: req.body.telefone
    });
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    res.status(500).send("Erro ao criar cliente.");
  }
});

app.get("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    if (!cliente) return res.status(404).send("Cliente não encontrado.");

    res.render("detalharCliente", { cliente });
  } catch (error) {
    console.error("Erro ao detalhar cliente:", error);
    res.status(500).send("Erro ao detalhar cliente.");
  }
});


app.get("/clientes/editar/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    res.render("editarCliente", { cliente });
  } catch (error) {
    console.error("Erro ao buscar cliente para edição:", error);
    res.status(500).send("Erro ao editar cliente.");
  }
});


app.post("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);

    cliente.nome = req.body.nome;
    cliente.telefone = req.body.telefone;

    await cliente.save();
    res.redirect("/clientes");

  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    res.status(500).send("Erro ao atualizar cliente.");
  }
});


app.get("/clientes/remover/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    await cliente.destroy();
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
    res.status(500).send("Erro ao excluir cliente.");
  }
});


// AGENDAMENTOS
app.get("/agendamentos", async (req, res) => {
  try {
    const agendamentos = await Agendamento.findAll({ raw: true });

    res.render("listarAgendamentos", { agendamentos });
  } catch (error) {
    console.error("Erro ao listar agendamentos:", error);
    res.status(500).send("Erro ao listar agendamentos.");
  }
});


app.post("/agendamentos/criar", async (req, res) => {
  try {
    await Agendamento.create({
      horario: req.body.horario,
      clienteId: req.body.clienteId,
      servicoId: req.body.servicoId
    });

    res.redirect("/agendamentos");
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    res.status(500).send("Erro ao criar agendamento.");
  }
});



app.get("/agendamentos/:id", async (req, res) => {
  try {
    const a = await Agendamento.findByPk(req.params.id, { raw: true });

    res.render("detalharAgendamento", { agendamento: a });
  } catch (error) {
    console.error("Erro ao detalhar agendamento:", error);
    res.status(500).send("Erro ao detalhar agendamento.");
  }
});


app.get("/agendamentos/editar/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id, { raw: true });

    const clientes = await Cliente.findAll({ raw: true });
    const servicos = await Servico.findAll({ raw: true });

    res.render("editarAgendamento", { agendamento, clientes, servicos });

  } catch (error) {
    console.error("Erro ao buscar agendamento para edição:", error);
    res.status(500).send("Erro ao editar agendamento.");
  }
});


app.post("/agendamentos/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);

    agendamento.horario = req.body.horario;
    agendamento.clienteId = req.body.clienteId;
    agendamento.servicoId = req.body.servicoId;

    await agendamento.save();
    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error);
    res.status(500).send("Erro ao atualizar agendamento.");
  }
});

app.get("/agendamentos/remover/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);
    await agendamento.destroy();

    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao remover agendamento:", error);
    res.status(500).send("Erro ao remover agendamento.");
  }
});


// HORÁRIOS DISPONÍVEIS
app.get("/agendamentos/disponiveis", async (req, res) => {
  try {
    const horarios = [
      "08:00", "09:00", "10:00", "11:00",
      "13:00", "14:00", "15:00", "16:00", "17:00"
    ];

    const ags = await Agendamento.findAll({ raw: true });
    const ocupados = ags.map(a => a.horario);

    const livres = horarios.filter(h => !ocupados.includes(h));

    res.render("agendamentos/disponiveis", { livres });

  } catch (error) {
    console.error("Erro ao carregar horários disponíveis:", error);
    res.status(500).send("Erro ao carregar horários disponíveis.");
  }
});

bd.sync({ force: false }) // force: true recria as tabelas (cuidado em produção!)
  .then(() => {
    console.log("Banco sincronizado com sucesso!");
    app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
  })
  .catch(err => console.error("Erro ao sincronizar banco:", err));