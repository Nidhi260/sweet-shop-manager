const request = require('supertest');
const app = require('../server');
const mongoose = require('mongoose');

describe('Sweet Shop API', () => {
    let token;
    let sweetId;

    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sweetshop_test');
        await mongoose.connection.db.dropDatabase(); // Clear DB before test
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    it('1. Should register a new user', async () => {
        const res = await request(app).post('/api/auth/register').send({
            username: 'admin',
            password: '123',
            role: 'admin' // Creating an admin for testing
        });
        expect(res.statusCode).toEqual(201);
    });

    it('2. Should login and get token', async () => {
        const res = await request(app).post('/api/auth/login').send({
            username: 'admin',
            password: '123'
        });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
        token = res.body.token;
    });

    it('3. Should create a sweet (Admin)', async () => {
        const res = await request(app)
            .post('/api/sweets')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Lollipop', category: 'Hard Candy', price: 2, quantity: 10 });
        expect(res.statusCode).toEqual(201);
        sweetId = res.body._id;
    });

    it('4. Should list sweets', async () => {
        const res = await request(app).get('/api/sweets');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it('5. Should purchase a sweet', async () => {
        const res = await request(app)
            .post(`/api/sweets/${sweetId}/purchase`)
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toEqual(200);
        expect(res.body.sweet.quantity).toBe(9); // 10 - 1
    });
});