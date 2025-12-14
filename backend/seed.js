require('dotenv').config();
const mongoose = require('mongoose');
const Sweet = require('./server').models?.Sweet || mongoose.model('Sweet');

const sampleSweets = [
    { 
        name: "Rainbow Lollipops", 
        category: "Candy", 
        price: 2, 
        quantity: 50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQABLuusGub04EEhqxDxhxwZ1C3jaVrjkppppbMAwLrMTP-ZNc62KqCnWA&s" 
    },
    { 
        name: "Dark Truffles", 
        category: "Chocolate", 
        price: 15, 
        quantity: 20,
        image: "data:image/jpeg;base64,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"
    },
    { 
        name: "Gummy Bears", 
        category: "Candy", 
        price: 5, 
        quantity: 100,
        image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=600&q=80"
    },
    { 
        name: "Red Velvet Cupcake", 
        category: "Cake", 
        price: 8, 
        quantity: 15,
        image: "https://www.yourcupofcake.com/wp-content/uploads/2013/01/Red-Velvet-Cupcakes-714x1024.jpg"
    },
    { 
        name: "Macarons (Box of 6)", 
        category: "Cake", 
        price: 12, 
        quantity: 10,
        // Distinct colorful macarons image
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80"
    },
    { 
        name: "Sour Worms", 
        category: "Candy", 
        price: 3, 
        quantity: 60,
        // Distinct neon gummy worms image
        image: "https://images.unsplash.com/photo-1499195333224-3ce974eecb47?auto=format&fit=crop&w=600&q=80"
    },
    { 
        name: "Hazelnut Bar", 
        category: "Chocolate", 
        price: 6, 
        quantity: 30,
        // Distinct chocolate bar image
         image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkEPxUZrZQYkhfNFmSob1WrxNZzbLX3ND759mB4c83_z--8yh7a4ipzw0&s"    },
    { 
        name: "Cheesecake Slice", 
        category: "Cake", 
        price: 9, 
        quantity: 8,
        // Distinct strawberry cheesecake image
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPN4uT_QfW2SKEKzj1GkJjLCCKPdsmg6UuQnLD2u6HGQ&s"
    },
    { 
        name: "Mint Hard Candy", 
        category: "Candy", 
        price: 1, 
        quantity: 200,
        // Distinct green mint candy image
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_EO07aGYxodUWIrI4IpfYu2-Us6Po4kNH_ysdTHKVArS8KqQ8CTQlO7M&s"
    },
    { 
        name: "Fudge Brownie", 
        category: "Chocolate", 
        price: 4, 
        quantity: 25,
        // Distinct chocolate brownie image
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTetdEAkpLf-_8on1zm2BRKFEEMruY-En9tJdOwNlxwA9tBh8bMwDl0Gfs&s"
    },
    { 
        name: "Cotton Candy", 
        category: "Candy", 
        price: 3, 
        quantity: 15,
        // Distinct pink cotton candy image
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReSkODMZyXi3vb4QSfEnKZ5gfV7Se-Qh8Y6Th90mkGYBvgyZGfaYGW4pE&s"
    },
    { 
        name: "Donut Box", 
        category: "Cake", 
        price: 10, 
        quantity: 12,
        // Distinct donut box image
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdeS34voJ8bM973wcc6vvHy5UPQ02LglLWj_Tpn7xjHL-VNsFsgpdq03Y&s"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB...");
        
        // 1. Clear old data
        await Sweet.deleteMany({}); 
        console.log("🗑️ Cleared old inventory.");

        // 2. Insert new data with images
        await Sweet.insertMany(sampleSweets);
        console.log("✅ Added 12 new sweets with DISTINCT images!");

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();