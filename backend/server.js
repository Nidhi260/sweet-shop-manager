require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors());

// --- 1. DATABASE MODELS (MongoDB Schemas) ---

// User Model
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' } // 'admin' or 'user'
});
const User = mongoose.model('User', UserSchema);

// Sweet Model
const SweetSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    quantity: Number,
    image:{type:String, default:"https://images.unsplash.com/photo-1582058091505-f87a2e55a40f"}
});
const Sweet = mongoose.model('Sweet', SweetSchema);

// Order Model (Stores purchase history)
const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    username: String,
    sweetName: String,
    price: Number,
    date: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', OrderSchema);

// --- 2. MIDDLEWARE ---

const authenticate = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).send('Access Denied');
    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid Token');
    }
};

const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') return res.status(403).send('Admin Access Only');
    next();
};

// --- 3. API ROUTES ---

// --- Auth Routes ---
app.post('/api/auth/register', async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const user = new User({ ...req.body, password: hashedPassword });
        await user.save();
        res.status(201).send('User Registered');
    } catch (e) { res.status(500).send(e.message); }
});

app.post('/api/auth/login', async (req, res) => {
    const user = await User.findOne({ username: req.body.username });
    if (!user) return res.status(400).send('User not found');
    const validPass = await bcrypt.compare(req.body.password, user.password);
    if (!validPass) return res.status(400).send('Invalid password');
    
    // Token now includes username
    const token = jwt.sign({ _id: user._id, role: user.role, username: user.username }, process.env.JWT_SECRET);
    res.json({ token, role: user.role });
});

// --- Sweet Routes ---

// Get All Sweets (Public or Protected)
app.get('/api/sweets', async (req, res) => {
    const sweets = await Sweet.find();
    res.json(sweets);
});

// Search Sweets
app.get('/api/sweets/search', async (req, res) => {
    const { query } = req.query;
    const sweets = await Sweet.find({ 
        $or: [
            { name: new RegExp(query, 'i') },
            { category: new RegExp(query, 'i') }
        ]
    });
    res.json(sweets);
});

// Add Sweet (Admin Only)
app.post('/api/sweets', authenticate, isAdmin, async (req, res) => {
    const sweet = new Sweet(req.body);
    await sweet.save();
    res.status(201).json(sweet);
});

// Update Sweet (Admin Only) - REQUIRED
app.put('/api/sweets/:id', authenticate, isAdmin, async (req, res) => {
    try {
        const sweet = await Sweet.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(sweet);
    } catch (e) { res.status(500).send(e.message); }
});

// Delete Sweet (Admin Only) - REQUIRED
app.delete('/api/sweets/:id', authenticate, isAdmin, async (req, res) => {
    await Sweet.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

// --- Inventory Routes ---

// Purchase Sweet (Updates Quantity & Saves Order)
app.post('/api/sweets/:id/purchase', authenticate, async (req, res) => {
    try {
        const sweet = await Sweet.findById(req.params.id);
        
        if (sweet && sweet.quantity > 0) {
            // 1. Decrease Stock
            sweet.quantity -= 1;
            await sweet.save();

            // 2. Save Order History
            const order = new Order({
                userId: req.user._id,
                username: req.user.username,
                sweetName: sweet.name,
                price: sweet.price
            });
            await order.save();

            res.json({ message: 'Purchased', sweet });
        } else {
            res.status(400).json({ message: 'Out of stock' });
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Restock Sweet (Admin Only) - REQUIRED
app.post('/api/sweets/:id/restock', authenticate, isAdmin, async (req, res) => {
    const { amount } = req.body;
    try {
        const sweet = await Sweet.findById(req.params.id);
        if (!sweet) return res.status(404).send('Sweet not found');
        
        sweet.quantity += parseInt(amount || 0);
        await sweet.save();
        res.json({ message: 'Restocked', sweet });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// --- 4. SERVER START ---
if (process.env.NODE_ENV !== 'test') {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => app.listen(process.env.PORT, () => console.log('Backend running on port ' + process.env.PORT)))
        .catch(err => console.error(err));
}

module.exports = app;