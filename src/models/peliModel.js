const db = require('../db');

//Obtener todas las películas
const obtenerPeliculas = (callback) => {
    const sql = 'SELECT * FROM peliculas';

    db.query(sql, callback)
}

//Crear una nueva pe lícula
const crearPelicula = (pelicula, callback) => {
    const sql = 'INSERT INTO peliculas (titulo, director, lanzamiento, genero) VALUES (?, ?, ?, ?)';

    db.query(
        sql, 
        [pelicula.titulo, pelicula.director, pelicula.lanzamiento, pelicula.genero], 
        callback
    )
}

//Actualizar una película existente
const actualizarPelicula = (id, pelicula, callback) => {
    const sql = 'UPDATE peliculas SET titulo = ?, director = ?, lanzamiento = ?, genero = ? WHERE id = ?';
    db.query(
        sql,
        [pelicula.titulo, pelicula.director, pelicula.lanzamiento, pelicula.genero, id],
        callback
    );
}


//Eliminar una película
const eliminarPelicula = (id, callback) => {
    const sql = 'DELETE FROM peliculas WHERE id = ?';
    db.query(
        sql, 
        [id], 
        callback
    );
}

module.exports = {
    obtenerPeliculas,
    crearPelicula,
    actualizarPelicula,
    eliminarPelicula
}