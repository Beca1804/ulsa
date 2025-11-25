const express = require('express');
const app = express();
const port = 3000;

//Ruta 1
app.get('/', (req, res) => {
  res.send('Bienvenido al API');
});

//Ruta 2
app.get('/saludo', (req, res) => {
  res.send('Aqui va el mensaje  1, !Hola desde express!');
});

//Ruta 3
app.get('/saludar/:msg', (req, res) => {
  res.send(`hola : ${req.params.msg}`);
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});

