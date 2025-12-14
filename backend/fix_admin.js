// backend/fix_admin.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// 1. Connect
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to DB..."))
    .catch(err => console.error(err));

// 2. Define User Model (Copy from server.js to be safe)
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' }
});
// Use existing model or compile new one
const User = mongoose.models.User || mongoose.model('User', UserSchema);

const fixAdmin = async () => {
    try {
        // Delete any existing user named 'admin'
        await User.deleteOne({ username: 'admin' });
        console.log("Old admin removed (if existed).");

        // Create FRESH Admin
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const adminUser = new User({
            username: 'admin',
            password: hashedPassword,
            role: 'admin' // Force role to admin
        });

        await adminUser.save();
        console.log("✅ NEW Admin created!");
        console.log("Username: admin");
        console.log("Password: admin123");
    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

fixAdmin();