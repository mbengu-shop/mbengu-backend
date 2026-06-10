describe('Lógica de negocio - productos', () => {

    test('Estado debe ser agotado cuando stock es 0', () => {
        const stock = 0;
        const estado = stock === 0 ? 'agotado' : 'disponible';
        expect(estado).toBe('agotado');
    });

    test('Estado debe ser disponible cuando stock es mayor a 0', () => {
        const stock = 5;
        const estado = stock === 0 ? 'agotado' : 'disponible';
        expect(estado).toBe('disponible');
    });

});