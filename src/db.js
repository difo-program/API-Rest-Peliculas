const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'peliculas'
})

connection.connect((error) => {
    if (error) {
        console.log('Error conectando a la base de datos');
    } else {
        console.log('Conectado a la base de datos MySQL');
    }
});

module.exports = connection;