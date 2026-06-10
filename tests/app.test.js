const request = require('supertest');
const app = require('../src/app');

describe('API Express', () => {
    describe('GET /students', () => {
        test('retourne 200', async () => {
            const response = await request(app).get('/students');
            expect(response.statusCode).toBe(200);
        });

        test('retourne un tableau', async () => {
            const response = await request(app).get('/students');
            expect(Array.isArray(response.body)).toBe(true);
        });
    });

    describe('GET /students/:id', () => {
        test('retourne un élève existant (id: 1)', async () => {
            const response = await request(app).get('/students/1');
            expect(response.statusCode).toBe(200);
            expect(response.body).toHaveProperty('id', 1);
        });

        test('retourne 404 pour un élève inexistant (id: 999)', async () => {
            const response = await request(app).get('/students/999');
            expect(response.statusCode).toBe(404);
            expect(response.body).toHaveProperty('error', 'Élève introuvable');
        });
    });

    describe('POST /students', () => {
        test('crée un nouvel élève', async () => {
            const newStudent = {
                firstName: 'Alice',
                lastName: 'Dupont',
                age: 20
            };
            const response = await request(app)
                .post('/students')
                .send(newStudent);
            
            expect(response.statusCode).toBe(201);
            expect(response.body).toHaveProperty('firstName', 'Alice');
            expect(response.body).toHaveProperty('id');
        });

        test('sans prénom retourne 400', async () => {
            const newStudent = {
                lastName: 'Dupont',
                age: 20
            };
            const response = await request(app)
                .post('/students')
                .send(newStudent);
            
            expect(response.statusCode).toBe(400);
            expect(response.body).toHaveProperty('error', 'Prénom, nom et âge obligatoires');
        });
    });
});
