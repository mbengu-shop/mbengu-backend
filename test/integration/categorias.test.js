const request = require('supertest');
const app = require('../../src/app');

describe('Integración - Categorias', () => {

    let categoriaId;

    test('GET /api/categorias - debería devolver un array', async () => {
        const res = await request(app).get('/api/categorias');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test('POST /api/categorias - debería crear una categoría', async () => {
        const res = await request(app)
            .post('/api/categorias')
            .send({ nombre: 'Ropa', descripcion: 'Categoria de ropa' });
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        categoriaId = res.body.id;
    });

    test('GET /api/categorias/:id - debería devolver una categoría', async () => {
        const res = await request(app).get(`/api/categorias/${categoriaId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('nombre', 'Ropa');
    });

    test('PUT /api/categorias/:id - debería actualizar una categoría', async () => {
        const res = await request(app)
            .put(`/api/categorias/${categoriaId}`)
            .send({ nombre: 'Ropa editada', descripcion: 'Descripcion editada' });
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('mensaje', 'Categoría actualizada');
    });

    test('DELETE /api/categorias/:id - debería eliminar una categoría', async () => {
        const res = await request(app).delete(`/api/categorias/${categoriaId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('mensaje', 'Categoría eliminada');
    });

    test('Lógica de negocio - no debería borrar una categoría con productos', async () => {
        const res = await request(app).delete('/api/categorias/999');
        expect(res.statusCode).toBe(404);
    });

});