const pool = require('../config/db');

const getAll = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener las categorías' });
    }
};

const getById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener la categoría' });
    }
};

const create = async (req, res) => {
    try {
        const {nombre, descripcion} = req.body;
        const [result] = await pool.query('INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion]);
        res.status(201).json({ id: result.insertId, nombre, descripcion });
    } catch (error) {
        res.status(500).json({ error: 'Error al crear la categoría' });
    }   
};

const update = async (req, res) => {
    try {
        const {nombre, descripcion} = req.body;
        await pool.query('UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?', [nombre, descripcion, req.params.id]);
        res.json({ mensaje: 'Categoría actualizada' });
    }catch (error) {
        res.status(500).json({ error: 'Error al actualizar la categoría' });
    }
};


const remove = async (req, res) => {
    try {
        const [productos] = await pool.query('SELECT * FROM productos WHERE categoria_id = ?', [req.params.id]);
        if (productos.length > 0) return res.status(400).json({ error: 'No se puede eliminar la categoría porque tiene productos asociados' });
        
        const [result] = await pool.query('DELETE FROM categorias WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
        
        res.json({ mensaje: 'Categoría eliminada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la categoría' });
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};