const pool = require('../config/db');

const getAll = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

const getById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

const create = async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, imagen_url, categoria_id, marca_id, peso } = req.body;
        // LÓGICA DE NEGOCIO: si el stock es 0 el estado es agotado
        const estado = stock === 0 ? 'agotado' : 'disponible';

        const [result] = await pool.query(
            'INSERT INTO productos (nombre, descripcion, precio, stock, estado, imagen_url, categoria_id, marca_id, peso ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [nombre, descripcion, precio, stock, estado, imagen_url, categoria_id, marca_id, peso]
        );
        
        res.status(201).json({ id: result.insertId, nombre, precio, stock, estado, peso });
    } catch (error) {
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

const update = async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, imagen_url, categoria_id, marca_id } = req.body;
        // LÓGICA DE NEGOCIO: si el stock es 0 el estado es agotado
        const estado = stock === 0 ? 'agotado' : 'disponible';
        await pool.query(
            'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, estado = ?, imagen_url = ?, categoria_id = ?, marca_id = ?, peso = ?  pesoWHERE id = ?',
            [nombre, descripcion, precio, stock, estado, imagen_url, categoria_id, marca_id, req.params.id]
        );
        res.json({ mensaje: 'Producto actualizado', estado });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

const remove = async (req, res) => {
    try {
        await pool.query('DELETE FROM productos WHERE id = ?', [req.params.id]);
        res.json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};

module.exports = { getAll, getById, create, update, remove };
