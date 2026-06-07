const pool = require('../config/db');

const getAll = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM marcas');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las marcas' });
    }
};

const getById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM marcas WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Marca no encontrada' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener la marca' });
    }
};

const create = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const [result] = await pool.query('INSERT INTO marcas (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion]);
        res.status(201).json({ id: result.insertId, nombre, descripcion });
    } catch (error) {
        res.status(500).json({ error: 'Error al crear la marca' });
    }
};

const update = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        await pool.query('UPDATE marcas SET nombre = ?, descripcion = ? WHERE id = ?', [nombre, descripcion, req.params.id]);
        res.json({ mensaje: 'Marca actualizada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar la marca' });
    }
};

const remove = async (req, res) => {
    try {
        await pool.query('DELETE FROM marcas WHERE id = ?', [req.params.id]);
        res.json({ mensaje: 'Marca eliminada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la marca' });
    }
};

module.exports = { getAll, getById, create, update, remove };