const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Rota teste
app.get("/", (req, res) => {
  res.send("Servidor rodando!");
});

// Rota da matrícula
app.post("/matricula", (req, res) => {
  const dados = req.body;

  console.log("Nova matrícula recebida:");
  console.log(dados);

  res.json({
    sucesso: true,
    mensagem: "Matrícula enviada com sucesso!"
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});