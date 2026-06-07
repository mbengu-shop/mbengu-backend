const request = require('supertest');
const app = require('../../src/app');

describe('Integración - Productos', () => {

    let productoId;

    test('GET /api/productos - debería devolver un array', async () => {
        const res = await request(app).get('/api/productos');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test('POST /api/productos - debería crear un producto', async () => {
        const res = await request(app)
            .post('/api/productos')
            .send({ 
                nombre: 'Camiseta', 
                descripcion: 'Camiseta de algodón', 
                precio: 19.99, 
                stock: 10,
                imagen_url: null,
                categoria_id: null,
                marca_id: null
            });
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        productoId = res.body.id;
    });

    test('GET /api/productos/:id - debería devolver un producto', async () => {
        const res = await request(app).get(`/api/productos/${productoId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('nombre', 'Camiseta');
    });

    test('PUT /api/productos/:id - debería actualizar un producto', async () => {
        const res = await request(app)
            .put(`/api/productos/${productoId}`)
            .send({ 
                nombre: 'Camiseta editada', 
                descripcion: 'Descripcion editada', 
                precio: 24.99, 
                stock: 0,
                imagen_url: null,
                categoria_id: null,
                marca_id: null
            });
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('estado', 'agotado');
    });

    test('Lógica de negocio - estado agotado cuando stock es 0', async () => {
        const res = await request(app).get(`/api/productos/${productoId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('estado', 'agotado');
    });

    test('DELETE /api/productos/:id - debería eliminar un producto', async () => {
        const res = await request(app).delete(`/api/productos/${productoId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('mensaje', 'Producto eliminado');
    });

});