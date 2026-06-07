const pool = require('../config/db');

const getAll = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM resenas');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las reseñas' });
    }
};

const getByProducto = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM resenas WHERE producto_id = ?', [req.params.producto_id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las reseñas del producto' });
    }
};

const create = async (req, res) => {
    try {
        const { producto_id, nombre_cliente, email, puntuacion, comentario } = req.body;
        const [result] = await pool.query(
            'INSERT INTO resenas (producto_id, nombre_cliente, email, puntuacion, comentario) VALUES (?, ?, ?, ?, ?)',
            [producto_id, nombre_cliente, email, puntuacion, comentario]
        );
        res.status(201).json({ id: result.insertId, producto_id, nombre_cliente, puntuacion });
    } catch (error) {
        res.status(500).json({ error: 'Error al crear la reseña' });
    }
};

const update = async (req, res) => {
    try {
        const { nombre_cliente, email, puntuacion, comentario } = req.body;
        await pool.query(
            'UPDATE resenas SET nombre_cliente = ?, email = ?, puntuacion = ?, comentario = ? WHERE id = ?',
            [nombre_cliente, email, puntuacion, comentario, req.params.id]
        );
        res.json({ mensaje: 'Reseña actualizada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar la reseña' });
    }
};

const remove = async (req, res) => {
    try {
        await pool.query('DELETE FROM resenas WHERE id = ?', [req.params.id]);
        res.json({ mensaje: 'Reseña eliminada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la reseña' });
    }
};

module.exports = { getAll, getByProducto, create, update, remove };