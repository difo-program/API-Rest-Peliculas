const express = require('express');
const app = express();

const peliculasRoutes = require('./routes/peliculas');

app.use(express.json());

app.use('/peliculas', peliculasRoutes);

app.listen(3000, () => {
    console.log('Servidor escuchando en http://localhost:3000');
})
