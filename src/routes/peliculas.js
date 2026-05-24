const express = require('express')
const router = express.Router()

const peliculaModel = require('../models/peliModel')


// Método Get de HTTP para consultar
router.get('/', async (req, res) => {
    
    peliculaModel.obtenerPeliculas((error, results) => {

        if (error) {
            res.status(500).json({ error: 'Error al obtener las películas' });
        } else {
            res.json(results);
        }

    })
})

// Método POST para crear
router.post('/', (req, res) => {
    const pelicula = req.body

    peliculaModel.crearPelicula(pelicula, (error, resultados) => {

        if (error) {
            res.status(500).send({ error: 'Error al crear la película' });
        } else {
            pelicula.id = resultados.insertId;

            res.status(201).json(pelicula);
        }
    })
})

// Método PUT para actualizar
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const pelicula = req.body;
    
    peliculaModel.actualizarPelicula(id, pelicula, (error, resultados) => {
        if (error) {
            res.status(500).send({ error: 'Error al actualizar la película' });
        } else {
            if(resultados.affectedRows === 0) {
                res.status(404).send({ error: 'Pelicula no encontrada' });
            } else {
                res.send(`Pelicula con id ${id} actualizada`);
            }
        }
    });
});


// Método DELETE del protocolo HTTP para eliminar
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    
    peliculaModel.eliminarPelicula(id, (error, resultados) => {
        if (error) {
            res.status(500).send({ error: 'Error al eliminar la película' });
        }else{
            res.send(`Pelicula con id ${id} eliminada`);
        }
    });
});


module.exports = router