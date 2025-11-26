const express = require('express');
const app = express();
const port = 3000;

//Ruta 1
app.get('/', (req, res) => {
  res.send('Rebeca Garcia , Argel Gonzalez');
});

//Ruta 2
app.get('/ulsa', (req, res) => {
  res.send('Contribuir a la transformación social y al desarrollo educativo a través de la formación integral de líderes, la generación de conocimiento y la proyección social');
});

//Ruta 4
app.get('/saludar/:msg', (req, res) => {
  res.send(`hola : ${req.params.msg}`);
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});

